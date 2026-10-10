"use client";

import * as React from "react";
import {
  MoreVertical,
  Pencil,
  Trash2,
  Eye,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  StatusBadge,
  PriorityBadge,
  DueDateBadge,
  TaskStatusType,
} from "@/components/tasks/task-badges";
import { TaskItem } from "@/components/tasks/task-card";
import { cn } from "@/lib/utils";

interface TaskTableProps {
  tasks: TaskItem[];
  onToggleComplete: (task: TaskItem) => void;
  onChangeStatus: (task: TaskItem, newStatus: TaskStatusType) => void;
  onEdit: (task: TaskItem) => void;
  onView: (task: TaskItem) => void;
  onDelete: (task: TaskItem) => void;
}

export function TaskTable({
  tasks,
  onToggleComplete,
  onChangeStatus,
  onEdit,
  onView,
  onDelete,
}: TaskTableProps) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs uppercase bg-secondary/50 text-muted-foreground border-b border-border">
            <tr>
              <th className="py-3 px-4 w-10">Done</th>
              <th className="py-3 px-4">Task</th>
              <th className="py-3 px-4 w-32">Priority</th>
              <th className="py-3 px-4 w-36">Status</th>
              <th className="py-3 px-4 w-36">Due Date</th>
              <th className="py-3 px-4 w-16 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tasks.map((task) => {
              const isCompleted = task.status === "COMPLETED";
              return (
                <tr
                  key={task.id}
                  className={cn(
                    "hover:bg-muted/40 transition-colors group",
                    isCompleted && "bg-muted/20"
                  )}
                >
                  <td className="py-3 px-4 align-top">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(task)}
                      className="mt-0.5 text-muted-foreground hover:text-primary transition-colors shrink-0"
                      aria-label={
                        isCompleted ? "Mark task incomplete" : "Mark task complete"
                      }
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 fill-emerald-50 dark:fill-emerald-950" />
                      ) : (
                        <Circle className="h-4.5 w-4.5 text-muted-foreground/60 hover:text-primary" />
                      )}
                    </button>
                  </td>

                  <td className="py-3 px-4 align-top">
                    <div
                      className="cursor-pointer space-y-0.5"
                      onClick={() => onView(task)}
                    >
                      <span
                        className={cn(
                          "font-medium text-foreground block",
                          isCompleted && "line-through text-muted-foreground"
                        )}
                      >
                        {task.title}
                      </span>
                      {task.description && (
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {task.description}
                        </p>
                      )}
                    </div>
                  </td>

                  <td className="py-3 px-4 align-top">
                    <PriorityBadge priority={task.priority} />
                  </td>

                  <td className="py-3 px-4 align-top">
                    <Select
                      value={task.status}
                      onValueChange={(val) => {
                        if (val) {
                          onChangeStatus(task, val as TaskStatusType);
                        }
                      }}
                    >
                      <SelectTrigger className="h-7 w-32 text-xs border-border bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TODO" className="text-xs">
                          To Do
                        </SelectItem>
                        <SelectItem value="IN_PROGRESS" className="text-xs">
                          In Progress
                        </SelectItem>
                        <SelectItem value="COMPLETED" className="text-xs">
                          Completed
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </td>

                  <td className="py-3 px-4 align-top">
                    <DueDateBadge dueDate={task.dueDate} status={task.status} />
                  </td>

                  <td className="py-3 px-4 text-right align-top">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        className="h-8 w-8 text-muted-foreground hover:text-foreground inline-flex items-center justify-center rounded-lg hover:bg-muted transition-colors cursor-pointer outline-none"
                        aria-label="Options"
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
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
