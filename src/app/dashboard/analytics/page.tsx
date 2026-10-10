"use client";

import * as React from "react";
import {
  TrendingUp,
  Layers,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { TaskStatsCards, TaskStatsData } from "@/components/tasks/task-stats-cards";
import { TaskStatsSkeleton } from "@/components/tasks/task-skeleton";
import { PriorityBadge, StatusBadge } from "@/components/tasks/task-badges";
import { TaskItem } from "@/components/tasks/task-card";
import { cn } from "@/lib/utils";

interface DetailedStats extends TaskStatsData {
  recentTasks?: TaskItem[];
}

export function AnalyticsPage() {
  const [stats, setStats] = React.useState<DetailedStats | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/tasks/stats");
        if (!res.ok) throw new Error("Failed to fetch statistics");
        const data = await res.json();
        setStats(data.stats);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading || !stats) {
    return (
      <div className="space-y-6">
        <DashboardHeader
          title="Productivity & Analytics"
          description="Detailed metrics and delivery progress"
        />
        <TaskStatsSkeleton />
      </div>
    );
  }

  const byPriority = stats.byPriority || {
    urgent: 0,
    high: 0,
    medium: 0,
    low: 0,
  };

  const priorityTotal =
    byPriority.urgent + byPriority.high + byPriority.medium + byPriority.low || 1;

  const urgentPct = Math.round((byPriority.urgent / priorityTotal) * 100);
  const highPct = Math.round((byPriority.high / priorityTotal) * 100);
  const mediumPct = Math.round((byPriority.medium / priorityTotal) * 100);
  const lowPct = Math.round((byPriority.low / priorityTotal) * 100);

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Productivity & Analytics"
        description="Data-driven overview of task distribution, urgency, and completion rate"
      />

      {/* Top 4 Metric Cards */}
      <TaskStatsCards stats={stats} />

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Completion Performance Card */}
        <Card className="border border-border/80 bg-card shadow-xs">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">
                  Completion Performance
                </CardTitle>
                <CardDescription className="text-xs">
                  Overall progress across all workspace tasks
                </CardDescription>
              </div>
              <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-4xl font-extrabold text-foreground tracking-tight">
                  {stats.completionRate}%
                </span>
                <span className="text-xs text-muted-foreground ml-2">
                  of total tasks finished
                </span>
              </div>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {stats.completed} of {stats.total} tasks
              </span>
            </div>

            {/* Custom Progress Bar */}
            <div className="space-y-2">
              <div className="h-3 w-full bg-secondary rounded-full overflow-hidden flex">
                <div
                  className="bg-emerald-500 h-full transition-all duration-500"
                  style={{
                    width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%`,
                  }}
                  title={`Completed: ${stats.completed}`}
                />
                <div
                  className="bg-blue-500 h-full transition-all duration-500"
                  style={{
                    width: `${stats.total > 0 ? (stats.inProgress / stats.total) * 100 : 0}%`,
                  }}
                  title={`In Progress: ${stats.inProgress}`}
                />
                <div
                  className="bg-slate-300 dark:bg-slate-700 h-full transition-all duration-500"
                  style={{
                    width: `${stats.total > 0 ? (stats.todo / stats.total) * 100 : 0}%`,
                  }}
                  title={`To Do: ${stats.todo}`}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Completed ({stats.completed})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-500" />
                  In Progress ({stats.inProgress})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                  To Do ({stats.todo})
                </span>
              </div>
            </div>

            {/* Overdue alert if overdue tasks exist */}
            {stats.overdue > 0 ? (
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-300 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" />
                  <span>
                    You have <strong>{stats.overdue}</strong> overdue task
                    {stats.overdue > 1 ? "s" : ""} past the deadline.
                  </span>
                </div>
                <Link
                  href="/dashboard"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-7 text-xs border-rose-300 text-rose-700 dark:border-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/40 shrink-0"
                  )}
                >
                  Resolve Now
                </Link>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>Great work! All your task deadlines are currently on schedule.</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Priority Breakdown Card */}
        <Card className="border border-border/80 bg-card shadow-xs">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">
                  Priority Breakdown
                </CardTitle>
                <CardDescription className="text-xs">
                  Distribution of workload by urgency levels
                </CardDescription>
              </div>
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Layers className="h-5 w-5" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Urgent */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  Urgent Priority
                </span>
                <span className="text-muted-foreground font-medium">
                  {byPriority.urgent} ({urgentPct}%)
                </span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div
                  className="bg-rose-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${urgentPct}%` }}
                />
              </div>
            </div>

            {/* High */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  High Priority
                </span>
                <span className="text-muted-foreground font-medium">
                  {byPriority.high} ({highPct}%)
                </span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${highPct}%` }}
                />
              </div>
            </div>

            {/* Medium */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-sky-500" />
                  Medium Priority
                </span>
                <span className="text-muted-foreground font-medium">
                  {byPriority.medium} ({mediumPct}%)
                </span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div
                  className="bg-sky-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${mediumPct}%` }}
                />
              </div>
            </div>

            {/* Low */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-400" />
                  Low Priority
                </span>
                <span className="text-muted-foreground font-medium">
                  {byPriority.low} ({lowPct}%)
                </span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div
                  className="bg-slate-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${lowPct}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Card */}
      {stats.recentTasks && stats.recentTasks.length > 0 && (
        <Card className="border border-border/80 bg-card shadow-xs">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">
                  Recent Tasks
                </CardTitle>
                <CardDescription className="text-xs">
                  Latest tasks updated in your workspace
                </CardDescription>
              </div>
              <Link
                href="/dashboard"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "gap-1 text-xs"
                )}
              >
                <span>View All Tasks</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border/60">
              {stats.recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="py-3 flex items-center justify-between gap-4 first:pt-0 last:pb-0"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {task.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Updated{" "}
                      {new Date(task.updatedAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <PriorityBadge priority={task.priority} />
                    <StatusBadge status={task.status} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default AnalyticsPage;
