import * as React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type TaskStatusType = "TODO" | "IN_PROGRESS" | "COMPLETED";
export type TaskPriorityType = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export function StatusBadge({ status }: { status: TaskStatusType }) {
  switch (status) {
    case "COMPLETED":
      return (
        <Badge
          variant="outline"
          className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800/60 font-medium text-xs gap-1"
        >
          <CheckCircle2 className="h-3 w-3" />
          <span>Completed</span>
        </Badge>
      );
    case "IN_PROGRESS":
      return (
        <Badge
          variant="outline"
          className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800/60 font-medium text-xs gap-1"
        >
          <Clock className="h-3 w-3 animate-spin text-blue-500" style={{ animationDuration: "4s" }} />
          <span>In Progress</span>
        </Badge>
      );
    case "TODO":
    default:
      return (
        <Badge
          variant="outline"
          className="bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/40 dark:text-slate-300 dark:border-slate-700 font-medium text-xs gap-1"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
          <span>To Do</span>
        </Badge>
      );
  }
}

export function PriorityBadge({ priority }: { priority: TaskPriorityType }) {
  switch (priority) {
    case "URGENT":
      return (
        <Badge
          variant="outline"
          className="bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800/60 font-semibold text-xs gap-1"
        >
          <AlertCircle className="h-3 w-3 text-rose-500" />
          <span>Urgent</span>
        </Badge>
      );
    case "HIGH":
      return (
        <Badge
          variant="outline"
          className="bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800/60 font-medium text-xs gap-1"
        >
          <AlertTriangle className="h-3 w-3 text-amber-500" />
          <span>High</span>
        </Badge>
      );
    case "MEDIUM":
      return (
        <Badge
          variant="outline"
          className="bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-400 dark:border-sky-800/60 font-medium text-xs"
        >
          <span>Medium</span>
        </Badge>
      );
    case "LOW":
    default:
      return (
        <Badge
          variant="outline"
          className="bg-neutral-50 text-neutral-600 border-neutral-200 dark:bg-neutral-800/40 dark:text-neutral-400 dark:border-neutral-700 font-medium text-xs"
        >
          <span>Low</span>
        </Badge>
      );
  }
}

export function DueDateBadge({
  dueDate,
  status,
}: {
  dueDate?: string | Date | null;
  status: TaskStatusType;
}) {
  if (!dueDate) return null;

  const date = new Date(dueDate);
  if (isNaN(date.getTime())) return null;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  const isOverdue = diffDays < 0 && status !== "COMPLETED";
  const isDueToday = diffDays === 0;

  let text = date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });

  if (diffDays === 0) text = "Today";
  else if (diffDays === 1) text = "Tomorrow";
  else if (diffDays === -1 && isOverdue) text = "Yesterday";
  else if (diffDays < -1 && isOverdue) text = `${Math.abs(diffDays)}d overdue`;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md border",
        isOverdue
          ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800"
          : isDueToday
          ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800"
          : "bg-muted text-muted-foreground border-transparent"
      )}
      title={`Due on ${date.toLocaleDateString()}`}
    >
      <Calendar className="h-3 w-3 shrink-0" />
      <span>{text}</span>
    </span>
  );
}
