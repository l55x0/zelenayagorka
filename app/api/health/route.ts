import { NextResponse } from "next/server";

import { getDatabase } from "@/lib/db";
import { logger } from "@/lib/logger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  try {
    const db = getDatabase();
    db.prepare("SELECT 1 AS ok").get();

    return NextResponse.json(
      {
        ok: true,
      },
      {
        status: 200,
      },
    );
  } catch {
    logger.error("health_database_unavailable", {
      errorCode: "internal_error",
      statusCode: 503,
    });

    return NextResponse.json(
      {
        ok: false,
      },
      {
        status: 503,
      },
    );
  }
}
