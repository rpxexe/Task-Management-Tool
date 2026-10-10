"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { taskCreateSchema, TaskCreateInput } from "@/lib/validations/task";
import { TaskItem } from "@/components/tasks/task-card";

interface TaskFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: TaskCreateInput) => Promise<void>;
  taskToEdit?: TaskItem | null;
}

export function TaskFormDialog({
  open,
  onOpenChange,
  onSubmit,
  taskToEdit,
}: TaskFormDialogProps) {
  const [loading, setLoading] = React.useState(false);
  const isEditing = Boolean(taskToEdit);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<TaskCreateInput>({
    resolver: zodResolver(taskCreateSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "TODO",
      priority: "MEDIUM",
      dueDate: "",
      tags: "",
    },
  });

  const selectedStatus = watch("status");
  const selectedPriority = watch("priority");

  React.useEffect(() => {
    if (taskToEdit) {
      let formattedDate = "";
      if (taskToEdit.dueDate) {
        const d = new Date(taskToEdit.dueDate);
        if (!isNaN(d.getTime())) {
          formattedDate = d.toISOString().split("T")[0];
        }
      }

      reset({
        title: taskToEdit.title,
        description: taskToEdit.description || "",
        status: taskToEdit.status,
        priority: taskToEdit.priority,
        dueDate: formattedDate,
        tags: taskToEdit.tags || "",
      });
    } else {
      reset({
        title: "",
        description: "",
        status: "TODO",
        priority: "MEDIUM",
        dueDate: "",
        tags: "",
      });
    }
  }, [taskToEdit, reset, open]);

  const onFormSubmit = async (data: TaskCreateInput) => {
    try {
      setLoading(true);
      await onSubmit(data);
      onOpenChange(false);
      reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            {isEditing ? "Edit Task" : "Create New Task"}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {isEditing
              ? "Update the details and properties for this task."
              : "Add a new task to your workspace with priority, deadline, and tags."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 py-2">
          {/* Title */}
          <div className="space-y-1.5">
            <Label htmlFor="task-title" className="text-xs font-medium">
              Task Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="task-title"
              placeholder="e.g. Design authentication workflow"
              {...register("title")}
              className="text-sm"
              disabled={loading}
              autoFocus
            />
            {errors.title && (
              <p className="text-xs text-destructive font-medium">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="task-description" className="text-xs font-medium">
              Description <span className="text-muted-foreground">(Optional)</span>
            </Label>
            <Textarea
              id="task-description"
              placeholder="Add key context, requirements, or acceptance criteria..."
              rows={3}
              {...register("description")}
              className="text-sm resize-none"
              disabled={loading}
            />
            {errors.description && (
              <p className="text-xs text-destructive font-medium">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Status & Priority Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Status</Label>
              <Select
                value={selectedStatus}
                onValueChange={(val) => {
                  if (val) {
                    setValue("status", val as TaskCreateInput["status"]);
                  }
                }}
                disabled={loading}
              >
                <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TODO">To Do</SelectItem>
                  <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                  <SelectItem value="COMPLETED">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Priority</Label>
              <Select
                value={selectedPriority}
                onValueChange={(val) => {
                  if (val) {
                    setValue("priority", val as TaskCreateInput["priority"]);
                  }
                }}
                disabled={loading}
              >
                <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LOW">Low</SelectItem>
                  <SelectItem value="MEDIUM">Medium</SelectItem>
                  <SelectItem value="HIGH">High</SelectItem>
                  <SelectItem value="URGENT">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Due Date & Tags Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="task-duedate" className="text-xs font-medium">
                Due Date <span className="text-muted-foreground">(Optional)</span>
              </Label>
              <Input
                id="task-duedate"
                type="date"
                {...register("dueDate")}
                className="text-sm"
                disabled={loading}
              />
              {errors.dueDate && (
                <p className="text-xs text-destructive font-medium">
                  {errors.dueDate.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="task-tags" className="text-xs font-medium">
                Tags <span className="text-muted-foreground">(Comma-separated)</span>
              </Label>
              <Input
                id="task-tags"
                placeholder="e.g. backend, auth, v1"
                {...register("tags")}
                className="text-sm"
                disabled={loading}
              />
              {errors.tags && (
                <p className="text-xs text-destructive font-medium">
                  {errors.tags.message}
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="pt-3 gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{isEditing ? "Save Changes" : "Create Task"}</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
