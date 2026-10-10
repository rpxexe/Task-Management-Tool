"use client";

import * as React from "react";
import {
  MoreVertical,
  Pencil,
  Trash2,
  Eye,
  CheckCircle2,
  Circle,
  Tag,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  StatusBadge,
  PriorityBadge,
  DueDateBadge,
  TaskStatusType,
  TaskPriorityType,
} from "@/components/tasks/task-badges";
import { cn } from "@/lib/utils";

export interface TaskItem {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatusType;
  priority: TaskPriorityType;
  dueDate: string | null;
  completedAt: string | null;
  tags: string | null;
  createdAt: string;
  updatedAt: string;
}

interface TaskCardProps {
  task: TaskItem;
  onToggleComplete: (task: TaskItem) => void;
  onEdit: (task: TaskItem) => void;
  onView: (task: TaskItem) => void;
  onDelete: (task: TaskItem) => void;
}

export function TaskCard({
  task,
  onToggleComplete,
  onEdit,
  onView,
  onDelete,
}: TaskCardProps) {
  const isCompleted = task.status === "COMPLETED";

  const parsedTags = React.useMemo(() => {
    if (!task.tags) return [];
    return task.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }, [task.tags]);

  return (
    <Card
      className={cn(
        "group relative border border-border/80 bg-card hover:border-primary/40 hover:shadow-xs transition-all duration-200",
        isCompleted && "bg-muted/30 border-border/50"
      )}
    >
      <CardContent className="p-4 space-y-3">
        {/* Top Badges & Actions */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <PriorityBadge priority={task.priority} />
            <StatusBadge status={task.status} />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              className="h-8 w-8 text-muted-foreground hover:text-foreground opacity-80 group-hover:opacity-100 inline-flex items-center justify-center rounded-lg hover:bg-muted transition-colors cursor-pointer outline-none"
              aria-label="Task options"
            >
              <MoreVertical className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem onClick={() => onView(task)} className="gap-2">
                <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                <span>View Details</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onEdit(task)} className="gap-2">
                <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                <span>Edit Task</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onDelete(task)}
                className="gap-2 text-destructive focus:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Task Title & Checkbox */}
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => onToggleComplete(task)}
            className="mt-0.5 text-muted-foreground hover:text-primary transition-colors shrink-0"
            aria-label={isCompleted ? "Mark task incomplete" : "Mark task complete"}
          >
            {isCompleted ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-500 fill-emerald-50 dark:fill-emerald-950" />
            ) : (
              <Circle className="h-5 w-5 text-muted-foreground/60 hover:text-primary" />
            )}
          </button>

          <div
            className="flex-1 min-w-0 cursor-pointer"
            onClick={() => onView(task)}
          >
            <h3
              className={cn(
                "text-sm font-semibold text-foreground leading-snug line-clamp-2",
                isCompleted && "line-through text-muted-foreground font-normal"
              )}
            >
              {task.title}
            </h3>

            {task.description && (
              <p className="text-xs text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                {task.description}
              </p>
            )}
          </div>
        </div>

        {/* Tags */}
        {parsedTags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
            {parsedTags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border/50"
              >
                <Tag className="h-2.5 w-2.5 text-muted-foreground" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        )}

        {/* Bottom Metadata: Due Date & Updated */}
        <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
          <DueDateBadge dueDate={task.dueDate} status={task.status} />
          <span className="text-[11px]">
            {new Date(task.createdAt).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
