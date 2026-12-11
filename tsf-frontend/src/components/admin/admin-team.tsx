"use client";

import * as React from "react";
import { UserPlus, Shield, KeyRound, CheckCircle2, Ban } from "lucide-react";
import {
  adminApi,
  type AuthUserProfile,
  type UserRole,
} from "@/lib/admin-api";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface AdminTeamProps {
  currentUser: AuthUserProfile;
  onMutated: () => void;
}

export function AdminTeam({ currentUser, onMutated }: AdminTeamProps) {
  const toast = useToast();
  const isAdmin = currentUser.role === "admin";

  const [users, setUsers] = React.useState<AuthUserProfile[]>([]);
  const [loading, setLoading] = React.useState(isAdmin);

  // Create team member form
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [role, setRole] = React.useState<UserRole>("admin");
  const [creating, setCreating] = React.useState(false);

  // Change own password
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [changingPass, setChangingPass] = React.useState(false);

  const loadUsers = React.useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const res = await adminApi.listUsers();
      setUsers(res.data);
    } catch (err) {
      toast.error("Could not load team", err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }, [isAdmin, toast]);

  React.useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await adminApi.createUser({
        name: name.trim(),
        email: email.trim(),
        password,
        phone: phone.trim() || undefined,
        role,
      });
      toast.success(
        "Team Access Granted!",
        `${res.user.email} can now sign in with role: ${res.user.role.toUpperCase()}.`
      );
      setName("");
      setEmail("");
      setPassword("");
      setPhone("");
      loadUsers();
      onMutated();
    } catch (err) {
      toast.error("Could Not Create Account", err instanceof Error ? err.message : "Error");
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateRole = async (userId: string, nextRole: UserRole) => {
    try {
      await adminApi.updateUser(userId, { role: nextRole });
      toast.success("Role Updated", `User role changed to ${nextRole.toUpperCase()}.`);
      loadUsers();
      onMutated();
    } catch (err) {
      toast.error("Update Blocked", err instanceof Error ? err.message : "Error");
    }
  };

  const handleToggleActive = async (u: AuthUserProfile) => {
    try {
      await adminApi.updateUser(u.id, { isActive: !u.isActive });
      toast.success(
        u.isActive ? "Access Suspended" : "Access Restored",
        `${u.email} has been ${u.isActive ? "deactivated" : "reactivated"}.`
      );
      loadUsers();
      onMutated();
    } catch (err) {
      toast.error("Action Blocked", err instanceof Error ? err.message : "Error");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangingPass(true);
    try {
      await adminApi.changePassword(currentPassword, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      toast.success("Password Updated", "Your account password has been changed securely.");
    } catch (err) {
      toast.error("Password Change Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setChangingPass(false);
    }
  };

  return (
    <div className="space-y-6">
      {isAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Grant Admin / Staff Access Form (5 cols) */}
          <form
            onSubmit={handleCreateUser}
            className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
              <div className="w-9 h-9 rounded-lg bg-navy-900 text-sky-300 flex items-center justify-center">
                <UserPlus className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-navy-900">
                  Grant Admin or Staff Access
                </h2>
                <p className="text-xs text-gray-500">
                  Add trustees, finance officers, or Karachi field staff
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-display font-bold text-gray-600 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Najam Saeed"
                  className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900"
                />
              </div>
              <div>
                <label className="block font-display font-bold text-gray-600 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="trustee@tarannumsaeedfoundation.org"
                  className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900"
                />
              </div>
              <div>
                <label className="block font-display font-bold text-gray-600 mb-1">
                  Temporary Password (min 8 chars) *
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Strong password"
                  className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-display font-bold text-gray-600 mb-1">
                    Access Role *
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full h-10 px-3 rounded-lg border border-gray-300 text-xs font-bold bg-white text-navy-900"
                  >
                    <option value="admin">Admin (Full Control + Team)</option>
                    <option value="staff">Staff (Operations &amp; Verification)</option>
                    <option value="volunteer">Volunteer</option>
                    <option value="donor">Donor</option>
                  </select>
                </div>
                <div>
                  <label className="block font-display font-bold text-gray-600 mb-1">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 1234567"
                    className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={creating}
              className="w-full h-10 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-bold transition-colors disabled:opacity-60 cursor-pointer"
            >
              {creating ? "Creating Account..." : "Create Account & Grant Access"}
            </button>
          </form>

          {/* Team Directory Table (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
              <Shield className="w-5 h-5 text-sky-600" />
              <div>
                <h2 className="font-display text-base font-bold text-navy-900">
                  Authorized Accounts ({users.length})
                </h2>
                <p className="text-xs text-gray-500">
                  Promote, demote, or suspend dashboard access in real time
                </p>
              </div>
            </div>

            {loading ? (
              <p className="text-xs text-gray-500 py-6 text-center">Loading users...</p>
            ) : (
              <div className="space-y-2.5">
                {users.map((u) => {
                  const isSelf = u.id === currentUser.id;
                  return (
                    <div
                      key={u.id}
                      className={cn(
                        "p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3",
                        u.isActive
                          ? "bg-surface border-gray-200"
                          : "bg-red-50/40 border-red-200 opacity-75"
                      )}
                    >
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-navy-900 flex items-center gap-1.5">
                          {u.name}
                          {isSelf && (
                            <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 text-[10px] font-bold">
                              You
                            </span>
                          )}
                        </p>
                        <p className="font-mono text-xs text-gray-600 truncate">{u.email}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          disabled={isSelf}
                          value={u.role}
                          onChange={(e) => handleUpdateRole(u.id, e.target.value as UserRole)}
                          className="h-8 px-2 rounded-md border border-gray-300 text-xs font-bold bg-white text-navy-900 disabled:opacity-60"
                        >
                          <option value="admin">Admin</option>
                          <option value="staff">Staff</option>
                          <option value="volunteer">Volunteer</option>
                          <option value="donor">Donor</option>
                        </select>

                        {!isSelf && (
                          <button
                            type="button"
                            onClick={() => handleToggleActive(u)}
                            className={cn(
                              "h-8 px-2.5 rounded-md font-display text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer",
                              u.isActive
                                ? "bg-red-100 text-red-700 hover:bg-red-200"
                                : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                            )}
                          >
                            {u.isActive ? (
                              <>
                                <Ban className="w-3 h-3" />
                                Suspend
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="w-3 h-3" />
                                Restore
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Change My Password Card */}
      <form
        onSubmit={handleChangePassword}
        className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs max-w-xl space-y-4"
      >
        <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
          <div className="w-9 h-9 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center">
            <KeyRound className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-navy-900">
              Change My Password
            </h2>
            <p className="text-xs text-gray-500">Signed in as {currentUser.email}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block font-display font-bold text-gray-600 mb-1">
              Current Password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900"
            />
          </div>
          <div>
            <label className="block font-display font-bold text-gray-600 mb-1">
              New Password (min 8 chars)
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={changingPass}
          className="px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-bold disabled:opacity-60 cursor-pointer"
        >
          {changingPass ? "Updating Password..." : "Update Password"}
        </button>
      </form>
    </div>
  );
}
