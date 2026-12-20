import { NextResponse } from "next/server";
import { getTravelUpdates } from "@/lib/updates";

export async function GET() {
  const updates = await getTravelUpdates();
  return NextResponse.json(
    { updates },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
