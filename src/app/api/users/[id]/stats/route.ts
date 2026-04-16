import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import {
  getUserStats,
  getUserRepoBreakdown,
  getUserTimeline,
  type TimeRange,
} from "@/lib/stats";

export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/api/users/[id]/stats">
) {
  const session = await auth();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await ctx.params;
  const searchParams = request.nextUrl.searchParams;
  const range = (searchParams.get("range") ?? "week") as TimeRange;
  const view = searchParams.get("view") ?? "summary";

  try {
    switch (view) {
      case "repos":
        return Response.json(await getUserRepoBreakdown(id, range));
      case "timeline":
        const days = parseInt(searchParams.get("days") ?? "90");
        return Response.json(await getUserTimeline(id, days));
      default:
        return Response.json(await getUserStats(id, range));
    }
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
