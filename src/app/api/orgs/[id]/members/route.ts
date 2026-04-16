import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/orgs/[id]/members">
) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await ctx.params;

  const membership = await prisma.membership.findUnique({
    where: { userId_orgId: { userId: session.user.id, orgId: id } },
  });

  if (!membership) {
    return Response.json({ error: "Not a member" }, { status: 403 });
  }

  const members = await prisma.membership.findMany({
    where: { orgId: id },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          displayName: true,
          avatarUrl: true,
        },
      },
    },
  });

  return Response.json(members);
}

export async function POST(
  request: Request,
  ctx: RouteContext<"/api/orgs/[id]/members">
) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await (ctx as { params: Promise<{ id: string }> }).params;

  const adminCheck = await prisma.membership.findUnique({
    where: { userId_orgId: { userId: session.user.id, orgId: id } },
  });

  if (!adminCheck || adminCheck.role !== "ADMIN") {
    return Response.json({ error: "Admin only" }, { status: 403 });
  }

  const { username } = await request.json();
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }

  const membership = await prisma.membership.create({
    data: { userId: user.id, orgId: id, role: "MEMBER" },
  });

  return Response.json(membership, { status: 201 });
}
