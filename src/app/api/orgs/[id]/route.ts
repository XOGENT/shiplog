import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import { getOrgStats, type TimeRange } from "@/lib/stats";

export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/api/orgs/[id]">
) {
  const session = await auth();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await ctx.params;
  const range = (request.nextUrl.searchParams.get("range") ?? "week") as TimeRange;

  try {
    const stats = await getOrgStats(id, range);
    return Response.json(stats);
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Failed to fetch org stats" },
      { status: 500 }
    );
  }
}
