import Link from "next/link";
import {
  Layers,
  ArrowRight,
  Database,
  ShieldCheck,
  Zap,
  BarChart3,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function LandingPage() {
  const features = [
    {
      title: "Neon PostgreSQL Persistence",
      description:
        "True cloud database persistence with real relational schemas, zero mock data, and automatic pooling.",
      icon: Database,
      badge: "PostgreSQL",
    },
    {
      title: "Better Auth Authentication",
      description:
        "Robust email & password authentication, secure session tokens, and cryptographic password hashing.",
      icon: ShieldCheck,
      badge: "Better Auth",
    },
    {
      title: "Smart Search, Filters & Sort",
      description:
        "Filter instantaneously by status, urgency priority, or deadline. Full-text search across titles, descriptions, and tags.",
      icon: SlidersHorizontal,
      badge: "Productivity",
    },
    {
      title: "Productivity Analytics",
      description:
        "Live metric dashboards tracking completion velocity, overdue warnings, and priority breakdown charts.",
      icon: BarChart3,
      badge: "Insights",
    },
    {
      title: "Next.js App Router & TypeScript",
      description:
        "Engineered with Next.js 16 App Router, React 19, strict TypeScript type checking, and Zod schemas.",
      icon: Zap,
      badge: "Modern Stack",
    },
    {
      title: "Adaptive Responsive Design",
      description:
        "Clean SaaS productivity interface with desktop sidebar, mobile drawer, dark mode, and keyboard accessibility.",
      icon: Sparkles,
      badge: "Tailwind & shadcn",
    },
  ];

  const techStack = [
    { name: "Next.js App Router", category: "Framework" },
    { name: "Neon PostgreSQL", category: "Database" },
    { name: "Prisma ORM 7", category: "Data Layer" },
    { name: "Better Auth", category: "Authentication" },
    { name: "TypeScript", category: "Language" },
    { name: "Tailwind CSS & shadcn", category: "Styling & UI" },
    { name: "React Hook Form & Zod", category: "Validation" },
    { name: "Lucide Icons", category: "Iconography" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20">
      {/* Navigation Header */}
      <header className="border-b border-border/80 sticky top-0 z-50 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold shadow-xs group-hover:bg-primary/20 transition-colors">
              <Layers className="h-5 w-5 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-foreground text-base tracking-tight leading-none">
                TaskPulse
              </span>
              <span className="text-[11px] text-muted-foreground font-mono mt-0.5">
                Skills Assessment
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-xs sm:text-sm font-medium"
              )}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "sm" }),
                "text-xs sm:text-sm font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-xs gap-1.5"
              )}
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-xs font-medium text-foreground">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span>Full-Stack Developer Skills Assessment</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">Production Ready</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-[1.12]">
          Modern Task Management,{" "}
          <span className="text-primary bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Built for High-Velocity Teams
          </span>
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          A full-stack, database-backed productivity application engineered with
          Next.js App Router, Prisma ORM, Neon PostgreSQL, and Better Auth.
          Real persistence, clean SaaS aesthetics, and high performance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/register"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-12 shadow-sm gap-2"
            )}
          >
            <span>Launch Your Workspace</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "w-full sm:w-auto h-12 px-8 text-foreground"
            )}
          >
            Sign In to Dashboard
          </Link>
        </div>

        {/* Live UI Mockup Preview */}
        <div className="pt-10 max-w-5xl mx-auto">
          <div className="rounded-2xl border border-border/80 bg-card/60 p-4 sm:p-6 shadow-xl backdrop-blur-xs space-y-4 text-left">
            {/* Mock Header */}
            <div className="flex items-center justify-between border-b border-border/60 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs text-muted-foreground font-mono ml-2">
                  taskpulse.app/dashboard
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="text-xs bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 gap-1"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Neon DB Connected</span>
                </Badge>
              </div>
            </div>

            {/* Mock Tasks Grid Preview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-xl border border-border bg-card space-y-2">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="text-[10px] bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400"
                  >
                    Urgent
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-[10px] bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400"
                  >
                    In Progress
                  </Badge>
                </div>
                <p className="text-xs font-semibold text-foreground">
                  Deploy schema migrations to Neon DB
                </p>
                <p className="text-[11px] text-muted-foreground line-clamp-2">
                  Execute Prisma DB push against live cloud Postgres instance.
                </p>
                <div className="pt-2 text-[10px] text-muted-foreground flex justify-between">
                  <span>Due Today</span>
                  <span className="font-mono">#infrastructure</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-card space-y-2">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="text-[10px] bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400"
                  >
                    High
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-[10px] bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400"
                  >
                    Completed
                  </Badge>
                </div>
                <p className="text-xs font-semibold text-foreground line-through text-muted-foreground">
                  Configure Better Auth sessions
                </p>
                <p className="text-[11px] text-muted-foreground line-clamp-2">
                  Multi-session cookie cache and salted password verification.
                </p>
                <div className="pt-2 text-[10px] text-muted-foreground flex justify-between">
                  <span>Yesterday</span>
                  <span className="font-mono">#auth</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-border bg-card space-y-2">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="text-[10px] bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-400"
                  >
                    Medium
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-[10px] bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/40 dark:text-slate-300"
                  >
                    To Do
                  </Badge>
                </div>
                <p className="text-xs font-semibold text-foreground">
                  Run end-to-end task validation tests
                </p>
                <p className="text-[11px] text-muted-foreground line-clamp-2">
                  Verify Zod inputs, REST endpoints, and statistics calculations.
                </p>
                <div className="pt-2 text-[10px] text-muted-foreground flex justify-between">
                  <span>In 2 days</span>
                  <span className="font-mono">#testing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-16 sm:py-24 bg-secondary/30 border-y border-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Engineered with Professional SaaS Principles
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every feature satisfies rigorous real-world standards — from
              relational data modeling in PostgreSQL to accessible interactive UI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Card
                  key={idx}
                  className="border border-border/80 bg-card hover:border-primary/40 hover:shadow-xs transition-all"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="secondary" className="text-[10px]">
                        {feat.badge}
                      </Badge>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-foreground">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack Banner */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-center">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Strict Assessment Tech Stack
          </h2>
          <p className="text-xs text-muted-foreground">
            Built strictly to specification with industry-standard frameworks
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {techStack.map((tech, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-border/80 bg-card text-left space-y-1"
            >
              <span className="text-[10px] uppercase font-semibold text-primary tracking-wider">
                {tech.category}
              </span>
              <p className="text-sm font-semibold text-foreground">
                {tech.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-card border border-border/80 shadow-md space-y-6">
          <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
            Ready to experience TaskPulse?
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Create an account or sign in to start organizing real tasks persisted
            in your Neon PostgreSQL database.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-11"
              )}
            >
              Create Free Account
            </Link>
            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full sm:w-auto h-11 px-8 text-foreground"
              )}
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border/80 py-8 px-4 sm:px-6 lg:px-8 bg-card/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-primary/10 text-primary flex items-center justify-center font-bold">
              <Layers className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="font-semibold text-foreground">TaskPulse</span>
            <span>— Full-Stack Developer Skills Assessment</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span>Next.js 16</span>
            <span>•</span>
            <span>Prisma 7</span>
            <span>•</span>
            <span>Neon Postgres</span>
            <span>•</span>
            <span>Better Auth</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
