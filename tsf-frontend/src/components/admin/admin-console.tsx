"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Banknote,
  HeartHandshake,
  Inbox,
  Users,
  BarChart3,
  ShieldCheck,
  LogOut,
  RefreshCw,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import {
  adminApi,
  clearStoredToken,
  type AdminOverviewResponse,
  type AuthUserProfile,
} from "@/lib/admin-api";
import { useToast } from "@/components/ui/toast";
import { AdminOverview } from "./admin-overview";
import { AdminDonations } from "./admin-donations";
import { AdminSponsorships } from "./admin-sponsorships";
import { AdminInbox } from "./admin-inbox";
import { AdminPeople } from "./admin-people";
import { AdminLedger } from "./admin-ledger";
import { AdminTeam } from "./admin-team";
import { cn } from "@/lib/utils";

type TabId =
  | "overview"
  | "donations"
  | "sponsorships"
  | "inbox"
  | "people"
  | "ledger"
  | "team";

export function AdminConsole() {
  const router = useRouter();
  const toast = useToast();

  const [checkingAuth, setCheckingAuth] = React.useState(true);
  const [user, setUser] = React.useState<AuthUserProfile | null>(null);
  const [activeTab, setActiveTab] = React.useState<TabId>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [overview, setOverview] = React.useState<AdminOverviewResponse | null>(null);
  const [refreshing, setRefreshing] = React.useState(false);

  const loadOverview = React.useCallback(async () => {
    setRefreshing(true);
    try {
      const data = await adminApi.getOverview();
      setOverview(data);
    } catch {
      // Handled by auth check
    } finally {
      setRefreshing(false);
    }
  }, []);

  React.useEffect(() => {
    adminApi
      .me()
      .then(({ user: profile }) => {
        if (profile.role !== "admin" && profile.role !== "staff") {
          toast.error("Access Denied", "Admin or Staff role is required to view this console.");
          router.replace("/login");
          return;
        }
        setUser(profile);
        setCheckingAuth(false);
        loadOverview();
      })
      .catch(() => {
        clearStoredToken();
        router.replace("/login");
      });
  }, [router, toast, loadOverview]);

  const handleLogout = async () => {
    await adminApi.logout();
    toast.success("Signed Out", "Your session has been cleared.");
    router.replace("/login");
  };

  if (checkingAuth || !user) {
    return (
      <div className="min-h-screen bg-navy-900 flex flex-col items-center justify-center text-white gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-sky-300 border-t-transparent animate-spin" />
        <p className="font-display text-sm text-sky-200">
          Verifying TSF Governance Session...
        </p>
      </div>
    );
  }

  const navItems: Array<{
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "donations",
      label: "Donations & Tracking",
      icon: Banknote,
      badge: overview?.kpis.pendingDonationsCount,
    },
    { id: "sponsorships", label: "Family Sponsorships", icon: HeartHandshake },
    {
      id: "inbox",
      label: "Inbox & Concerns",
      icon: Inbox,
      badge:
        (overview?.kpis.newContactsCount ?? 0) + (overview?.kpis.openConcernsCount ?? 0),
    },
    {
      id: "people",
      label: "Applications & Volunteers",
      icon: Users,
      badge: overview?.kpis.pendingApplicationsCount,
    },
    { id: "ledger", label: "Impact, Nisab & List", icon: BarChart3 },
    { id: "team", label: "Team & Admin Access", icon: ShieldCheck },
  ];

  const activeTitle = navItems.find((n) => n.id === activeTab)?.label ?? "Overview";

  const sidebarContent = (
    <div className="flex flex-col h-full bg-navy-900 text-white">
      {/* Brand Header */}
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-lg px-2 py-1.5 shrink-0">
            <Image
              src="/images/logo/TSF-LOGO.png"
              alt="TSF"
              width={56}
              height={36}
              className="h-7 w-auto object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold leading-tight truncate">TSF Console</p>
            <p className="text-[11px] text-sky-300 uppercase tracking-wider font-semibold">
              Governance Desk
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 text-sky-200 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Admin navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={cn(
                "w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl font-display text-xs sm:text-[13px] font-semibold transition-all cursor-pointer",
                active
                  ? "bg-sky-500 text-white shadow-md"
                  : "text-sky-100/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.badge === "number" && item.badge > 0 && (
                <span
                  className={cn(
                    "px-2 py-0.5 rounded-full font-mono text-[10px] font-bold shrink-0",
                    active ? "bg-white text-navy-900" : "bg-amber-400 text-navy-950"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Profile & Actions */}
      <div className="p-4 border-t border-white/10 space-y-3 bg-navy-950/60">
        <div className="px-2">
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-xs font-bold text-white truncate">{user.name}</p>
            <span className="px-2 py-0.5 rounded bg-sky-500/25 border border-sky-400/40 font-display text-[10px] font-bold uppercase text-sky-200">
              {user.role}
            </span>
          </div>
          <p className="font-mono text-[11px] text-sky-200/70 truncate mt-0.5">{user.email}</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-display font-semibold text-sky-100 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-1 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/35 text-xs font-display font-semibold text-red-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-[264px] shrink-0 sticky top-0 h-screen shadow-xl">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-[272px] h-full shadow-2xl">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileMenuOpen(false)}
            className="flex-1 bg-navy-950/60 backdrop-blur-xs"
          />
        </div>
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200/90 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-gray-200 text-navy-900 hover:bg-surface cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-navy-900 truncate">
                {activeTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-display text-[11px] font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Supabase Live
            </span>
            <button
              type="button"
              onClick={loadOverview}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface hover:bg-sky-50 border border-gray-200 text-navy-900 font-display text-xs font-bold transition-colors cursor-pointer"
            >
              <RefreshCw className={cn("w-3.5 h-3.5 text-sky-600", refreshing && "animate-spin")} />
              Refresh
            </button>
          </div>
        </header>

        {/* Active Tab Workspace */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1400px] w-full mx-auto">
          {activeTab === "overview" && (
            <AdminOverview
              overview={overview}
              onNavigateTab={(tab) => setActiveTab(tab as TabId)}
            />
          )}
          {activeTab === "donations" && <AdminDonations onMutated={loadOverview} />}
          {activeTab === "sponsorships" && <AdminSponsorships onMutated={loadOverview} />}
          {activeTab === "inbox" && <AdminInbox onMutated={loadOverview} />}
          {activeTab === "people" && <AdminPeople onMutated={loadOverview} />}
          {activeTab === "ledger" && (
            <AdminLedger currentUserRole={user.role} onMutated={loadOverview} />
          )}
          {activeTab === "team" && (
            <AdminTeam currentUser={user} onMutated={loadOverview} />
          )}
        </main>
      </div>
    </div>
  );
}
