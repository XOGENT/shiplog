import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orgs = await prisma.organization.findMany({
    where: {
      memberships: { some: { userId: session.user.id } },
    },
    include: {
      _count: { select: { memberships: true } },
    },
  });

  return Response.json(orgs);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, description } = await request.json();
  if (!name) {
    return Response.json({ error: "Name is required" }, { status: 400 });
  }

  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const org = await prisma.organization.create({
    data: {
      name,
      slug,
      description,
      memberships: {
        create: {
          userId: session.user.id,
          role: "ADMIN",
        },
      },
    },
  });

  return Response.json(org, { status: 201 });
}
