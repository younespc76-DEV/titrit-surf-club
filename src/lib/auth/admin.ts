import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { AdminRole } from "@/types/domain";

export interface AdminSessionContext {
  userId: string;
  email: string;
  fullName: string;
  role: AdminRole;
}

const ADMIN_ROLES: AdminRole[] = [
  "owner",
  "manager",
  "receptionist",
  "surf_instructor",
  "content_editor",
];

/**
 * Server-side authorization guard verifying Supabase Auth session AND database role.
 * Never relies on client cookies or hidden frontend routes alone.
 */
export async function requireAdminRole(
  allowedRoles: AdminRole[] = ADMIN_ROLES
): Promise<
  | { ok: true; session: AdminSessionContext }
  | { ok: false; response: NextResponse }
> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "ADMIN_BACKEND_UNCONFIGURED",
          message:
            "Supabase Auth environment variables are not configured. Configure Supabase before accessing admin APIs.",
        },
        { status: 503 }
      ),
    };
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "UNAUTHORIZED", message: "Authentication required." },
        { status: 401 }
      ),
    };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role_id, full_name, email, is_active")
    .eq("id", user.id)
    .single();

  if (profileError || !profile || !profile.is_active) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "FORBIDDEN", message: "Active staff profile required." },
        { status: 403 }
      ),
    };
  }

  const role = profile.role_id as AdminRole;
  if (!allowedRoles.includes(role)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "INSUFFICIENT_ROLE", message: `Role '${role}' cannot perform this action.` },
        { status: 403 }
      ),
    };
  }

  return {
    ok: true,
    session: {
      userId: user.id,
      email: profile.email || user.email || "",
      fullName: profile.full_name || "Staff Member",
      role,
    },
  };
}
