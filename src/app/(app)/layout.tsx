import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Nav } from "@/components/nav";
import { TooltipProvider } from "@/components/ui/tooltip";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <TooltipProvider>
      <Nav
        user={{
          name: session.user.name,
          image: session.user.image,
          email: session.user.email,
          username: (session.user as Record<string, unknown>).username as string,
        }}
      />
      <main className="flex-1">{children}</main>
    </TooltipProvider>
  );
}
