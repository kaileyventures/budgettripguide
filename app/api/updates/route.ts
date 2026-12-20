import { NextResponse } from "next/server";
import { getUpdates } from "@/lib/updates";

export async function GET() {
  const updates = await getUpdates();
  return NextResponse.json(
    { updates },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
