"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  BedDouble,
  Calendar,
  Compass,
  FileText,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Package,
  Settings,
  ShieldCheck,
  Users,
  Waves,
} from "lucide-react";
import { createBrowserSupabaseClient, isSupabasePublicConfigured } from "@/lib/supabase/client";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { OuazziStar } from "@/components/ui/BrandMarks";
import type { AdminRole } from "@/types/domain";

interface OverviewPayload {
  session: {
    userId: string;
    email: string;
    fullName: string;
    role: AdminRole;
  };
  siteSettings: {
    site_mode: "prelaunch" | "live";
    confirmed_address: string | null;
    contact_email: string | null;
    contact_phone: string | null;
    whatsapp_number: string | null;
    instagram_url: string | null;
    live_payments_enabled: boolean;
    show_public_reviews: boolean;
  } | null;
  bookings: Array<{
    id: string;
    reference_code: string;
    check_in: string;
    check_out: string;
    guest_count: number;
    status: string;
    total_mad: number;
  }>;
  openingInterest: Array<{
    id: string;
    reference_code: string;
    full_name: string;
    email: string;
    country: string | null;
    preferred_check_in: string | null;
    preferred_check_out: string | null;
    accommodation_slug: string | null;
    status: string;
  }>;
  contactMessages: Array<{
    id: string;
    full_name: string;
    email: string;
    subject: string;
    status: string;
  }>;
  newsletterSubscribers: Array<{
    id: string;
    email: string;
    locale: string;
    consent_timestamp: string;
  }>;
  accommodations: Array<{
    id: string;
    slug: string;
    name_en: string;
    max_guests: number;
    base_nightly_rate_mad: number | null;
    is_concept: boolean;
  }>;
  packages: Array<{
    id: string;
    slug: string;
    name_en: string;
    duration_nights: number;
    base_price_mad: number | null;
  }>;
  auditLogs: Array<{
    id: string;
    actor_role: string | null;
    action: string;
    entity_type: string;
    created_at: string;
  }>;
}

const ADMIN_MODULES = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, roles: ["owner", "manager", "receptionist", "surf_instructor", "content_editor"] },
  { id: "interest", label: "Opening Interest", icon: Compass, roles: ["owner", "manager", "receptionist"] },
  { id: "bookings", label: "Bookings & Calendar", icon: Calendar, roles: ["owner", "manager", "receptionist"] },
  { id: "accommodations", label: "Rooms & Availability", icon: BedDouble, roles: ["owner", "manager", "receptionist"] },
  { id: "surf", label: "Surf & Rentals", icon: Waves, roles: ["owner", "manager", "surf_instructor"] },
  { id: "packages", label: "Packages & Pricing", icon: Package, roles: ["owner", "manager"] },
  { id: "content", label: "Gallery & Content", icon: ImageIcon, roles: ["owner", "manager", "content_editor"] },
  { id: "messages", label: "Messages & Newsletter", icon: Inbox, roles: ["owner", "manager", "receptionist"] },
  { id: "settings", label: "Site Configuration", icon: Settings, roles: ["owner"] },
  { id: "audit", label: "Audit Logs", icon: FileText, roles: ["owner", "manager"] },
] as const;

type ModuleId = (typeof ADMIN_MODULES)[number]["id"];

export function AdminDashboardClient() {
  const supabaseConfigured = isSupabasePublicConfigured();
  const [activeTab, setActiveTab] = useState<ModuleId>("overview");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loadingSession, setLoadingSession] = useState(supabaseConfigured);

  const [modeInput, setModeInput] = useState<"prelaunch" | "live">("prelaunch");
  const [addressInput, setAddressInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [settingsMsg, setSettingsMsg] = useState("");

  const fetchOverview = async () => {
    try {
      const res = await fetch("/api/admin/overview");
      if (res.ok) {
        const json = (await res.json()) as OverviewPayload;
        setData(json);
        if (json.siteSettings) {
          setModeInput(json.siteSettings.site_mode);
          setAddressInput(json.siteSettings.confirmed_address || "");
          setEmailInput(json.siteSettings.contact_email || "");
        }
      } else {
        setData(null);
      }
    } catch {
      setData(null);
    } finally {
      setLoadingSession(false);
    }
  };

  useEffect(() => {
    if (!supabaseConfigured) return;
    let active = true;
    fetch("/api/admin/overview")
      .then((res) => (res.ok ? (res.json() as Promise<OverviewPayload>) : null))
      .then((json) => {
        if (!active) return;
        setData(json);
        if (json?.siteSettings) {
          setModeInput(json.siteSettings.site_mode);
          setAddressInput(json.siteSettings.confirmed_address || "");
          setEmailInput(json.siteSettings.contact_email || "");
        }
      })
      .catch(() => {
        if (active) setData(null);
      })
      .finally(() => {
        if (active) setLoadingSession(false);
      });
    return () => {
      active = false;
    };
  }, [supabaseConfigured]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const client = createBrowserSupabaseClient();
    if (!client) {
      setAuthError("Supabase Auth is not configured in environment variables.");
      return;
    }
    setAuthLoading(true);
    const { error } = await client.auth.signInWithPassword({ email, password });
    setAuthLoading(false);
    if (error) {
      setAuthError(error.message);
      return;
    }
    setPassword("");
    await fetchOverview();
  };

  const handleSignOut = async () => {
    const client = createBrowserSupabaseClient();
    if (client) await client.auth.signOut();
    setData(null);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsMsg("");
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        siteMode: modeInput,
        confirmedAddress: addressInput || null,
        contactEmail: emailInput || null,
        livePaymentsEnabled: false,
        showPublicReviews: false,
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setSettingsMsg(
        json.fieldErrors
          ? Object.values(json.fieldErrors).flat().join(" ")
          : json.message || "Update rejected."
      );
      return;
    }
    setSettingsMsg(`Site configuration updated cleanly (SITE_MODE = ${json.siteMode}).`);
    await fetchOverview();
  };

  // Unauthenticated or Unconfigured Secure Gate
  if (!loadingSession && !data) {
    return (
      <div dir="ltr" className="mx-auto max-w-6xl space-y-10 text-left text-[#FAF8F3]">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Authentication Card */}
          <div className="border border-[#FAF8F3]/15 bg-[#243239] p-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center bg-[#17252B] text-[#E9B65C]">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <p className="eyebrow text-[#E9B65C]">RBAC Staff Portal</p>
                <h2 className="font-display text-2xl font-bold text-[#FAF8F3] uppercase">
                  Administrator Sign In
                </h2>
              </div>
            </div>

            {!supabaseConfigured && (
              <div className="mt-6 flex items-start gap-3 border-s-4 border-[#E9B65C] bg-[#17252B] p-4 text-xs leading-relaxed text-[#BAC9D1]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" />
                <p>
                  <strong className="text-[#FAF8F3]">Protected Gate Active:</strong> Supabase Auth
                  environment variables are not configured in this preview. Live admin APIs strictly
                  reject unauthenticated requests with HTTP 503/401. Follow{" "}
                  <code className="text-[#E9B65C]">docs/ADMIN_SETUP.md</code> to provision an
                  initial Owner account securely without hardcoded passwords.
                </p>
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="admin-email" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
                  Staff Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  disabled={!supabaseConfigured}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@your-domain.ma"
                  className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3] placeholder:text-[#9FAEB5] disabled:opacity-55"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-password" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  disabled={!supabaseConfigured}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3] disabled:opacity-55"
                />
              </div>

              {authError && (
                <p role="alert" className="text-xs font-medium text-[#F69166]">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={!supabaseConfigured || authLoading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E9B65C] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase hover:bg-[#FAF8F3] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <KeyRound className="h-4 w-4" />
                <span>{authLoading ? "Verifying..." : "Authenticate with Supabase"}</span>
              </button>
            </form>
          </div>

          {/* Transparent RBAC Architecture & Protected Module Matrix */}
          <div className="space-y-6 border border-[#FAF8F3]/15 bg-[#123F49] p-8 text-[#FAF8F3] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow text-[#E9B65C]">Database-Enforced Authorization</p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase sm:text-3xl">
                  Operational Dashboard Modules
                </h2>
              </div>
              <span className="border border-[#E9B65C]/45 bg-[#17252B]/60 px-3 py-1 font-mono text-xs text-[#E9B65C]">
                SITE_MODE = {siteConfig.mode.toUpperCase()}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#BAC9D1]">
              Every administrative query and mutation is guarded by Supabase Auth JWT verification,
              server-side role checks (<code className="text-[#E9B65C]">requireAdminRole</code>),
              and PostgreSQL Row Level Security policies across 5 operational roles.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {ADMIN_MODULES.map((mod) => (
                <div
                  key={mod.id}
                  className="flex items-start gap-3 border border-[#FAF8F3]/15 bg-[#17252B]/65 p-4"
                >
                  <mod.icon className="mt-0.5 h-4 w-4 shrink-0 text-[#E9B65C]" />
                  <div>
                    <p className="text-sm font-semibold text-[#FAF8F3]">{mod.label}</p>
                    <p className="mt-0.5 text-[11px] text-[#9FAEB5]">
                      Roles: {mod.roles.join(", ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 border-t border-[#FAF8F3]/15 pt-4 text-xs text-[#E9B65C]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Zero hardcoded admin passwords · Audit logging enabled for sensitive mutations</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loadingSession || !data) {
    return (
      <div className="mx-auto max-w-5xl border border-[#FAF8F3]/15 bg-[#243239] p-12 text-center text-sm text-[#9FAEB5]">
        Verifying administrator session...
      </div>
    );
  }

  const permittedModules = ADMIN_MODULES.filter((m) =>
    (m.roles as readonly string[]).includes(data.session.role)
  );

  return (
    <div className="mx-auto max-w-7xl space-y-8 text-[#FAF8F3]">
      {/* Authenticated Staff Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-[#FAF8F3]/15 bg-[#123F49] p-6 text-[#FAF8F3]">
        <div className="flex items-center gap-3">
          <OuazziStar className="h-6 w-6" color="#E9B65C" />
          <div>
            <p className="text-xs tracking-widest text-[#E9B65C] uppercase">
              {data.session.role.replace("_", " ")} · SITE_MODE:{" "}
              {data.siteSettings?.site_mode || siteConfig.mode}
            </p>
            <h2 className="font-display text-xl font-bold uppercase">
              {data.session.fullName} ({data.session.email})
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/25 px-4 py-2 text-xs font-semibold tracking-wider uppercase hover:border-[#E9B65C] hover:text-[#E9B65C]"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Role-Filtered Workspace Navigation */}
      <div className="flex flex-wrap gap-2">
        {permittedModules.map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => setActiveTab(mod.id)}
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-semibold tracking-wider uppercase",
              activeTab === mod.id
                ? "border-[#E9B65C] bg-[#E9B65C] text-[#17252B]"
                : "border-[#FAF8F3]/15 bg-[#243239] text-[#FAF8F3] hover:border-[#E9B65C]"
            )}
          >
            <mod.icon className="h-3.5 w-3.5" />
            <span>{mod.label}</span>
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Pre-Launch Interests", count: data.openingInterest.length, icon: Compass },
            { label: "Live Bookings", count: data.bookings.length, icon: Calendar },
            { label: "Contact Messages", count: data.contactMessages.length, icon: Mail },
            { label: "Newsletter Subscribers", count: data.newsletterSubscribers.length, icon: Users },
          ].map((stat) => (
            <div key={stat.label} className="border border-[#FAF8F3]/15 bg-[#243239] p-6">
              <stat.icon className="h-5 w-5 text-[#E9B65C]" />
              <p className="mt-3 font-display text-4xl font-bold text-[#FAF8F3]">{stat.count}</p>
              <p className="mt-1 text-xs font-semibold tracking-wider text-[#9FAEB5] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Pre-Launch Interest Table */}
      {activeTab === "interest" && (
        <div className="overflow-x-auto border border-[#FAF8F3]/15 bg-[#243239]">
          <table className="w-full min-w-[720px] text-start text-sm">
            <thead>
              <tr className="bg-[#123F49] text-xs tracking-wider text-[#FAF8F3] uppercase">
                <th className="p-3.5 text-start">Ref</th>
                <th className="p-3.5 text-start">Guest</th>
                <th className="p-3.5 text-start">Dates</th>
                <th className="p-3.5 text-start">Concept</th>
                <th className="p-3.5 text-start">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF8F3]/10">
              {data.openingInterest.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-[#9FAEB5]">
                    No pre-launch interest registrations recorded yet.
                  </td>
                </tr>
              ) : (
                data.openingInterest.map((row) => (
                  <tr key={row.id}>
                    <td className="p-3.5 font-mono text-xs text-[#E9B65C]">{row.reference_code}</td>
                    <td className="p-3.5">
                      {row.full_name} <span className="text-xs text-[#9FAEB5]">({row.email})</span>
                    </td>
                    <td className="p-3.5 text-xs">
                      {row.preferred_check_in} → {row.preferred_check_out}
                    </td>
                    <td className="p-3.5 text-xs">{row.accommodation_slug}</td>
                    <td className="p-3.5 text-xs font-semibold text-[#E9B65C] uppercase">{row.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Site Configuration Tab (Owner Only) */}
      {activeTab === "settings" && data.session.role === "owner" && (
        <form
          onSubmit={handleSaveSettings}
          className="max-w-2xl space-y-5 border border-[#FAF8F3]/15 bg-[#243239] p-8"
        >
          <h3 className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
            Operational Mode &amp; Verified Business Details
          </h3>

          <div className="space-y-1.5">
            <label htmlFor="cfg-mode" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
              SITE_MODE
            </label>
            <select
              id="cfg-mode"
              value={modeInput}
              onChange={(e) => setModeInput(e.target.value as "prelaunch" | "live")}
              className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3]"
            >
              <option value="prelaunch">prelaunch (Recommended until opening)</option>
              <option value="live">live (Requires verified address &amp; business email)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="cfg-address" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
              Confirmed Taghazout Property Address
            </label>
            <input
              id="cfg-address"
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="cfg-email" className="block text-xs font-bold tracking-wider text-[#E9B65C] uppercase">
              Official Contact Email
            </label>
            <input
              id="cfg-email"
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full border border-[#FAF8F3]/25 bg-[#17252B] px-4 py-3 text-sm text-[#FAF8F3]"
            />
          </div>

          {settingsMsg && (
            <p role="status" className="text-xs font-medium text-[#E9B65C]">
              {settingsMsg}
            </p>
          )}

          <button
            type="submit"
            className="rounded-full bg-[#E9B65C] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#17252B] uppercase hover:bg-[#FAF8F3]"
          >
            Save Configuration
          </button>
        </form>
      )}

      {/* Other tabs concise real-data views */}
      {activeTab !== "overview" && activeTab !== "interest" && activeTab !== "settings" && (
        <div className="border border-[#FAF8F3]/15 bg-[#243239] p-8 text-sm text-[#9FAEB5]">
          <p className="font-display text-xl font-bold text-[#FAF8F3] uppercase">
            {ADMIN_MODULES.find((m) => m.id === activeTab)?.label}
          </p>
          <p className="mt-2">
            Connected to PostgreSQL RLS tables. Records currently loaded:{" "}
            {activeTab === "bookings" && `${data.bookings.length} bookings`}
            {activeTab === "accommodations" && `${data.accommodations.length} accommodation categories`}
            {activeTab === "packages" && `${data.packages.length} packages`}
            {activeTab === "messages" &&
              `${data.contactMessages.length} messages · ${data.newsletterSubscribers.length} newsletter subscribers`}
            {activeTab === "audit" && `${data.auditLogs.length} audit log events`}
            {(activeTab === "surf" || activeTab === "content") && "Ready for operational management."}
          </p>
        </div>
      )}
    </div>
  );
}
