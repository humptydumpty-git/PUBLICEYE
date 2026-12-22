"use client";

import { useCallback, useEffect, useState } from "react";
import { roleLabel, useAuth, type Profile, type Role } from "@/lib/auth";

interface Notice {
  email: string;
  tempPassword: string;
}

/**
 * Administrator-only user management (mounted in the Secure Desk "Users"
 * tab). The administrator is the sole role that can create accounts and
 * reset passwords; every action is verified again server-side.
 */
export default function UsersManager() {
  const { profile, getAccessToken } = useAuth();
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState<Notice | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Create-account form
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState<Role>("user");
  const [creating, setCreating] = useState(false);

  const authFetch = useCallback(
    async (path: string, init: RequestInit = {}) => {
      const token = await getAccessToken();
      return fetch(path, {
        ...init,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          ...(init.headers || {}),
        },
      });
    },
    [getAccessToken]
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await authFetch("/api/admin/users");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load users.");
      setUsers(data.users as Profile[]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load users.");
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    load();
  }, [load]);

  async function createUser(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setError("");
    setNotice(null);
    try {
      const res = await authFetch("/api/admin/users", {
        method: "POST",
        body: JSON.stringify({ email, display_name: displayName, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not create user.");
      if (data.tempPassword) {
        setNotice({ email, tempPassword: data.tempPassword });
      }
      setEmail("");
      setDisplayName("");
      setRole("user");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create user.");
    } finally {
      setCreating(false);
    }
  }

  async function resetPassword(target: Profile) {
    if (
      !confirm(
        `Reset the password for ${target.email}? They will get a temporary password and must change it at next login.`
      )
    )
      return;
    setBusyId(target.id);
    setError("");
    setNotice(null);
    try {
      const res = await authFetch(
        `/api/admin/users/${target.id}/reset-password`,
        { method: "POST", body: JSON.stringify({}) }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Reset failed.");
      setNotice({ email: target.email, tempPassword: data.tempPassword });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reset failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteUser(target: Profile) {
    if (
      !confirm(
        `Permanently delete ${target.email}? This removes the account completely and cannot be undone.`
      )
    )
      return;
    setBusyId(target.id);
    setError("");
    try {
      const res = await authFetch(`/api/admin/users/${target.id}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Delete failed.");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function patchUser(target: Profile, patch: Partial<Profile>) {
    setBusyId(target.id);
    setError("");
    try {
      const res = await authFetch(`/api/admin/users/${target.id}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed.");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  const inputCls =
    "w-full rounded-md border border-black/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand";

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-extrabold text-ink">Users &amp; Access</h1>
        <p className="mt-1 text-sm text-ink/60">
          Only administrators can create accounts, reset passwords,
          suspend accounts and delete users. New accounts use the default
          first-login password 12345678 and must change it before
          accessing anything.
        </p>
      </div>

      {notice && (
        <div className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-bold">
            Temporary password for {notice.email}
          </p>
          <p className="mt-1 break-all font-mono text-base">
            {notice.tempPassword}
          </p>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                navigator.clipboard?.writeText(notice.tempPassword)
              }
              className="rounded-md bg-amber-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-800"
            >
              Copy password
            </button>
            <span className="text-xs">
              Hand this to the user privately — it is shown only once. They
              must change it at first login.
            </span>
          </div>
        </div>
      )}

      {error && (
        <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {/* Create user */}
      <form
        onSubmit={createUser}
        className="mb-6 rounded-xl border border-black/10 bg-white p-5"
      >
        <h2 className="mb-3 text-sm font-extrabold uppercase tracking-wide text-brand">
          Create new user
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className={inputCls}
          />
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Full name (optional)"
            className={inputCls}
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className={inputCls}
            aria-label="Role"
          >
            <option value="user">User — site account</option>
            <option value="editor">Editor — newsroom desk access</option>
            <option value="admin">Administrator — full control</option>
          </select>
          <button
            type="submit"
            disabled={creating}
            className="rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            {creating ? "Creating…" : "Create user"}
          </button>
        </div>
        <p className="mt-2 text-xs text-ink/50">
          The new account gets the default password 12345678 and must
          change it at first login.
        </p>
      </form>

      {/* User list */}
      <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
        {loading ? (
          <p className="p-6 text-sm text-ink/60">Loading users…</p>
        ) : users.length === 0 ? (
          <p className="p-6 text-sm text-ink/60">No users yet.</p>
        ) : (
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-mist text-left text-ink/60">
              <tr>
                <th className="px-4 py-3 font-semibold">User</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const isSelf = profile?.id === u.id;
                return (
                  <tr key={u.id} className="border-t border-black/5 align-top">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-ink">
                        {u.display_name || u.email}
                        {isSelf && (
                          <span className="ml-2 rounded-full bg-mist px-2 py-0.5 text-[10px] font-bold uppercase text-ink/60">
                            You
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-ink/50">{u.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-mist px-2 py-0.5 text-xs font-semibold text-ink/80">
                        {roleLabel(u.role)}
                      </span>
                      {!isSelf && (
                        <select
                          value={u.role}
                          disabled={busyId === u.id}
                          onChange={(e) => {
                            const next = e.target.value as Role;
                            if (
                              confirm(
                                `Change ${u.email} to “${roleLabel(next)}”?`
                              )
                            )
                              patchUser(u, { role: next });
                          }}
                          className="mt-1.5 block rounded-md border border-black/10 bg-white px-2 py-1 text-xs outline-none focus:border-brand"
                          aria-label={`Change role for ${u.email}`}
                        >
                          <option value="user">User</option>
                          <option value="editor">Editor</option>
                          <option value="admin">Administrator</option>
                        </select>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          u.is_active
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {u.is_active ? "Active" : "Suspended"}
                      </span>
                      {u.must_change_password && (
                        <span className="ml-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                          Must change password
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={busyId === u.id || !u.is_active}
                          onClick={() => resetPassword(u)}
                          className="rounded-md bg-black/5 px-3 py-1.5 text-xs font-semibold text-ink/80 hover:bg-black/10 disabled:opacity-50"
                        >
                          Reset password
                        </button>
                        {!isSelf && (
                          <>
                            <button
                              type="button"
                              disabled={busyId === u.id}
                              onClick={() =>
                                patchUser(u, { is_active: !u.is_active })
                              }
                              className="rounded-md bg-black/5 px-3 py-1.5 text-xs font-semibold text-ink/70 hover:bg-red-50 hover:text-brand disabled:opacity-50"
                            >
                              {u.is_active ? "Suspend" : "Unsuspend"}
                            </button>
                            <button
                              type="button"
                              disabled={busyId === u.id}
                              onClick={() => deleteUser(u)}
                              className="rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
