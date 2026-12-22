"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Session, User } from "@supabase/supabase-js";
import { getSupabaseBrowser } from "./supabase/client";

export type Role = "admin" | "editor" | "user";

export interface Profile {
  id: string;
  email: string;
  role: Role;
  display_name: string | null;
  must_change_password: boolean;
  is_active: boolean;
  created_at?: string;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  isAdmin: boolean;
  isStaff: boolean;
  mustChangePassword: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  getAccessToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// GoTrue surfaces transient database/connection failures (its small
// connection pool on shared projects blips under load) as
// "Database error querying schema". Retry those once before giving up,
// and translate them into a message the user can act on.
function isTransientSignInError(error: {
  message: string;
  status?: number;
}): boolean {
  if (typeof error.status === "number" && error.status >= 500) return true;
  const msg = error.message.toLowerCase();
  return (
    msg.includes("database error querying schema") ||
    msg.includes("database error") ||
    msg.includes("fetch failed") ||
    msg.includes("network") ||
    msg.includes("load failed")
  );
}

async function fetchProfile(userId: string): Promise<Profile | null> {
  const sb = getSupabaseBrowser();
  const { data } = await sb
    .from("pe_users")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  return (data as Profile) ?? null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const sbRef = useRef(getSupabaseBrowser());

  // Initial session + live auth state changes.
  useEffect(() => {
    const sb = sbRef.current;
    let mounted = true;

    sb.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const { data: sub } = sb.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  // Load the app profile whenever the signed-in user changes.
  // Disabled accounts are signed straight back out.
  useEffect(() => {
    if (!user) {
      setProfile(null);
      return;
    }
    let alive = true;
    fetchProfile(user.id).then(async (p) => {
      if (!alive) return;
      if (p && !p.is_active) {
        await sbRef.current.auth.signOut();
        setProfile(null);
        return;
      }
      setProfile(p);
    });
    return () => {
      alive = false;
    };
  }, [user]);

  const refreshProfile = useCallback(async () => {
    if (!user) return;
    setProfile(await fetchProfile(user.id));
  }, [user]);

  const signIn = useCallback<AuthContextValue["signIn"]>(
    async (email, password) => {
      const sb = sbRef.current;
      const attempt = () =>
        sb.auth.signInWithPassword({ email, password });
      let { error } = await attempt();
      // One retry for transient auth-service failures; a pool blip usually
      // clears within a second and a second attempt goes through.
      if (error && isTransientSignInError(error)) {
        await new Promise((resolve) => setTimeout(resolve, 800));
        ({ error } = await attempt());
      }
      if (error) {
        return {
          error:
            error.message === "Invalid login credentials"
              ? "Invalid email or password."
              : isTransientSignInError(error)
                ? "The sign-in service is briefly unavailable. Please try again in a moment."
                : error.message,
        };
      }
      return {};
    },
    []
  );

  const signOut = useCallback(async () => {
    await sbRef.current.auth.signOut();
    setUser(null);
    setSession(null);
    setProfile(null);
  }, []);

  const getAccessToken = useCallback(async () => {
    const { data } = await sbRef.current.auth.getSession();
    return data.session?.access_token ?? null;
  }, []);

  // Mandatory password change: users who must change their password are
  // funnelled to /change-password from every other route.
  useEffect(() => {
    if (loading || !profile) return;
    if (!profile.must_change_password) return;
    const allowed = pathname.startsWith("/change-password");
    if (!allowed) {
      router.replace(
        `/change-password?next=${encodeURIComponent(pathname)}`
      );
    }
  }, [loading, profile, pathname, router]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      profile,
      loading,
      isAdmin: profile?.role === "admin",
      isStaff: profile?.role === "admin" || profile?.role === "editor",
      mustChangePassword: profile?.must_change_password ?? false,
      signIn,
      signOut,
      refreshProfile,
      getAccessToken,
    }),
    [
      user,
      session,
      profile,
      loading,
      signIn,
      signOut,
      refreshProfile,
      getAccessToken,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

export function roleLabel(role: Role): string {
  if (role === "admin") return "Administrator";
  if (role === "editor") return "Editor";
  return "User";
}
