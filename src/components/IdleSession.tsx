"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";
import IdleLogout from "./IdleLogout";

/**
 * Global 5-minute idle logout for every signed-in session (admin,
 * editor and user). Anonymous public reading is never interrupted.
 * The login page itself is excluded so a signed-out visitor is never
 * "timed out" before signing in.
 */
export default function IdleSession() {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  if (loading || !user) return null;
  if (pathname === "/pe-access") return null;
  return <IdleLogout />;
}
