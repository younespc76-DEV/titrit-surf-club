import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { isSupabaseAdminConfigured, isSupabaseServerConfigured } from "@/lib/supabase/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    brand: siteConfig.brand.name,
    siteMode: siteConfig.mode,
    databaseConfigured: isSupabaseServerConfigured() && isSupabaseAdminConfigured(),
    paymentsEnabled: siteConfig.features.livePaymentsEnabled,
    timestamp: new Date().toISOString(),
  });
}
