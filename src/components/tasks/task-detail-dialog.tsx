"use client";

import * as React from "react";
import {
  Calendar,
  Clock,
  Tag,
  Pencil,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  StatusBadge,
  PriorityBadge,
  DueDateBadge,
} from "@/components/tasks/task-badges";
import { TaskItem } from "@/components/tasks/task-card";

interface TaskDetailDialogProps {
  task: TaskItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: (task: TaskItem) => void;
  onDelete: (task: TaskItem) => void;
}

export function TaskDetailDialog({
  task,
  open,
  onOpenChange,
  onEdit,
  onDelete,
}: TaskDetailDialogProps) {
  if (!task) return null;

  const parsedTags = task.tags
    ? task.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <PriorityBadge priority={task.priority} />
            <StatusBadge status={task.status} />
          </div>
          <DialogTitle className="text-lg font-semibold leading-snug">
            {task.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2 text-sm">
          {/* Description */}
          {task.description ? (
            <div className="space-y-1">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Description
              </span>
              <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed p-3 rounded-lg bg-secondary/40 border border-border/60">
                {task.description}
              </p>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground italic">
              No description provided for this task.
            </p>
          )}

          {/* Properties Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-secondary/30 border border-border/50 space-y-1">
              <span className="text-muted-foreground font-medium flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>Due Date</span>
              </span>
              <div>
                {task.dueDate ? (
                  <DueDateBadge dueDate={task.dueDate} status={task.status} />
                ) : (
                  <span className="text-muted-foreground">None</span>
                )}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-secondary/30 border border-border/50 space-y-1">
              <span className="text-muted-foreground font-medium flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                <span>Created</span>
              </span>
              <span className="text-foreground font-medium block">
                {new Date(task.createdAt).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </span>
            </div>
          </div>

          {/* Completed Timestamp if completed */}
          {task.completedAt && (
            <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
              <span>
                Completed on{" "}
                {new Date(task.completedAt).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </span>
            </div>
          )}

          {/* Tags */}
          {parsedTags.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Tags
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {parsedTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border"
                  >
                    <Tag className="h-3 w-3 text-muted-foreground" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="pt-2 gap-2">
          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              onOpenChange(false);
              onDelete(task);
            }}
            className="gap-1.5"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              onOpenChange(false);
              onEdit(task);
            }}
            className="gap-1.5"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
