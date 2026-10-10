"use client";

import * as React from "react";
import {
  CheckCircle2,
  Clock,
  ListTodo,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface TaskStatsData {
  total: number;
  completed: number;
  inProgress: number;
  todo: number;
  overdue: number;
  completionRate: number;
  byPriority?: {
    urgent: number;
    high: number;
    medium: number;
    low: number;
  };
}

interface TaskStatsCardsProps {
  stats: TaskStatsData;
}

export function TaskStatsCards({ stats }: TaskStatsCardsProps) {
  const cards = [
    {
      title: "Total Tasks",
      value: stats.total,
      subtitle: `${stats.completed} completed (${stats.completionRate}%)`,
      icon: ListTodo,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      subtitle: "Active workflows",
      icon: Clock,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Completed",
      value: stats.completed,
      subtitle: `${stats.completionRate}% completion rate`,
      icon: CheckCircle2,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Overdue",
      value: stats.overdue,
      subtitle: stats.overdue > 0 ? "Requires attention" : "All deadlines on track",
      icon: AlertCircle,
      color: stats.overdue > 0 ? "text-rose-500" : "text-muted-foreground",
      bg: stats.overdue > 0 ? "bg-rose-500/10" : "bg-muted",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card key={idx} className="border border-border/80 bg-card shadow-xs">
            <CardContent className="p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-medium text-muted-foreground truncate">
                  {card.title}
                </p>
                <div className="text-2xl font-bold tracking-tight text-foreground">
                  {card.value}
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  {card.subtitle}
                </p>
              </div>

              <div
                className={cn(
                  "h-11 w-11 rounded-xl flex items-center justify-center shrink-0",
                  card.bg,
                  card.color
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
