import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  Ship,
  GitCommitHorizontal,
  GitPullRequest,
  Eye,
  Users,
  BarChart3,
  Flame,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: GitCommitHorizontal,
    title: "Commit Tracking",
    description:
      "Every commit, every line of code — tracked and visualized across all your repos.",
    color: "text-purple-500 bg-purple-500/10",
  },
  {
    icon: GitPullRequest,
    title: "PR Analytics",
    description:
      "Track PRs opened, merged, and reviewed. See cycle times and throughput.",
    color: "text-emerald-500 bg-emerald-500/10",
  },
  {
    icon: Eye,
    title: "Review Activity",
    description:
      "See how many reviews you're doing and how you help your team ship faster.",
    color: "text-orange-500 bg-orange-500/10",
  },
  {
    icon: BarChart3,
    title: "Rich Dashboards",
    description:
      "Beautiful heatmaps, charts, and breakdowns — per day, week, month, and repo.",
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    icon: Users,
    title: "Team Insights",
    description:
      "Create organizations, invite your team, and see everyone's contributions.",
    color: "text-pink-500 bg-pink-500/10",
  },
  {
    icon: Flame,
    title: "Streaks & Goals",
    description:
      "Track your contribution streaks and stay motivated with daily goals.",
    color: "text-amber-500 bg-amber-500/10",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="rounded-lg bg-primary p-1.5">
                <Ship className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold tracking-tight">ShipLog</span>
            </Link>
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
              >
                Sign In
              </Link>
              <Link
                href="/login"
                className={cn(buttonVariants({ size: "sm" }), "gap-2")}
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute top-40 left-1/4 h-[400px] w-[600px] rounded-full bg-accent/10 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary mb-8">
            <Sparkles className="h-4 w-4" />
            Track everything you ship
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            See what you{" "}
            <span className="gradient-text">shipped</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed mb-10">
            ShipLog tracks your GitHub activity and turns it into beautiful
            dashboards you can actually show off. Commits, PRs, reviews —
            broken down by day, week, month, and project.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className={cn(buttonVariants({ size: "lg" }), "h-12 px-8 text-base gap-2")}
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Sign in with GitHub
            </Link>
            <Link
              href="#features"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 px-8 text-base"
              )}
            >
              See Features
            </Link>
          </div>

          {/* Floating stats preview */}
          <div className="mt-16 mx-auto max-w-4xl">
            <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 shadow-2xl shadow-primary/5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Commits", value: "1,247", color: "text-purple-500" },
                  { label: "PRs Merged", value: "89", color: "text-emerald-500" },
                  { label: "Reviews", value: "156", color: "text-orange-500" },
                  { label: "Day Streak", value: "23", color: "text-amber-500" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-4">
                    <p className={`text-3xl sm:text-4xl font-bold tabular-nums ${stat.color}`}>
                      {stat.value}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Everything you need to{" "}
              <span className="gradient-text">track your impact</span>
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              ShipLog pulls your GitHub activity and presents it in a way
              that makes you look as productive as you actually are.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              const [textColor, bgColor] = feature.color.split(" ");
              return (
                <div
                  key={feature.title}
                  className="group rounded-xl border border-border/50 bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div
                    className={`inline-flex rounded-xl p-3 mb-4 transition-transform duration-300 group-hover:scale-110 ${bgColor}`}
                  >
                    <Icon className={`h-6 w-6 ${textColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Ready to see what you shipped?
          </h2>
          <p className="mx-auto max-w-lg text-muted-foreground mb-8">
            Connect your GitHub in seconds and start tracking your contributions today.
          </p>
          <Link
            href="/login"
            className={cn(buttonVariants({ size: "lg" }), "h-12 px-8 text-base gap-2")}
          >
            Get Started Free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary p-1">
                <Ship className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-sm font-semibold">ShipLog</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Built by{" "}
              <a
                href="https://github.com/XOGENT"
                className="underline underline-offset-4 hover:text-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                XOGENT
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
