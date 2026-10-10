import * as React from "react";
import { CheckCircle2, ListTodo, Plus, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TaskEmptyStateProps {
  type: "no-tasks" | "no-results";
  onNewTaskClick?: () => void;
  onResetFilters?: () => void;
}

export function TaskEmptyState({
  type,
  onNewTaskClick,
  onResetFilters,
}: TaskEmptyStateProps) {
  if (type === "no-results") {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center flex flex-col items-center justify-center space-y-3">
        <div className="h-12 w-12 rounded-full bg-secondary text-muted-foreground flex items-center justify-center">
          <SearchX className="h-6 w-6" />
        </div>
        <div className="space-y-1 max-w-sm">
          <h3 className="text-base font-semibold text-foreground">
            No matching tasks found
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            We couldn&apos;t find any tasks matching your current search or
            filter parameters.
          </p>
        </div>
        {onResetFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onResetFilters}
            className="text-xs mt-2"
          >
            Clear Filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-dashed border-border bg-card/50 p-12 text-center flex flex-col items-center justify-center space-y-4">
      <div className="h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shadow-xs">
        <ListTodo className="h-7 w-7 text-primary" />
      </div>
      <div className="space-y-1.5 max-w-sm">
        <h3 className="text-base font-semibold text-foreground">
          No tasks in your workspace yet
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Stay organized, set priorities, and track your deliverables with real
          PostgreSQL persistence.
        </p>
      </div>
      {onNewTaskClick && (
        <Button
          onClick={onNewTaskClick}
          size="sm"
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
        >
          <Plus className="h-4 w-4" />
          <span>Create First Task</span>
        </Button>
      )}
    </div>
  );
}
