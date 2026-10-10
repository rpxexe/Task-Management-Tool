"use client";

import * as React from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { TaskStatsCards, TaskStatsData } from "@/components/tasks/task-stats-cards";
import { TaskFilters, FilterState } from "@/components/tasks/task-filters";
import { TaskCard, TaskItem } from "@/components/tasks/task-card";
import { TaskTable } from "@/components/tasks/task-table";
import { TaskFormDialog } from "@/components/tasks/task-form-dialog";
import { TaskDetailDialog } from "@/components/tasks/task-detail-dialog";
import { TaskDeleteDialog } from "@/components/tasks/task-delete-dialog";
import { TaskEmptyState } from "@/components/tasks/task-empty-state";
import {
  TaskStatsSkeleton,
  TaskCardsSkeleton,
  TaskTableSkeleton,
} from "@/components/tasks/task-skeleton";
import { TaskCreateInput } from "@/lib/validations/task";
import { TaskStatusType } from "@/components/tasks/task-badges";

export default function DashboardPage() {
  const [tasks, setTasks] = React.useState<TaskItem[]>([]);
  const [stats, setStats] = React.useState<TaskStatsData | null>(null);
  const [loading, setLoading] = React.useState(true);

  // Filter state
  const [filters, setFilters] = React.useState<FilterState>({
    search: "",
    status: "ALL",
    priority: "ALL",
    sortBy: "createdAt",
    sortOrder: "desc",
    viewMode: "grid",
  });

  // Modal dialog states
  const [formOpen, setFormOpen] = React.useState(false);
  const [taskToEdit, setTaskToEdit] = React.useState<TaskItem | null>(null);
  const [detailOpen, setDetailOpen] = React.useState(false);
  const [selectedTask, setSelectedTask] = React.useState<TaskItem | null>(null);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [taskToDelete, setTaskToDelete] = React.useState<TaskItem | null>(null);

  // Fetch Tasks from REST API
  const fetchTasks = React.useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append("search", filters.search);
      if (filters.status !== "ALL") params.append("status", filters.status);
      if (filters.priority !== "ALL") params.append("priority", filters.priority);
      params.append("sortBy", filters.sortBy);
      params.append("sortOrder", filters.sortOrder);

      const res = await fetch(`/api/tasks?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to fetch tasks");
      const data = await res.json();
      setTasks(data.tasks || []);
    } catch (err) {
      console.error(err);
      toast.error("Error loading tasks");
    }
  }, [filters]);

  // Fetch Stats from REST API
  const fetchStats = React.useCallback(async () => {
    try {
      const res = await fetch("/api/tasks/stats");
      if (!res.ok) throw new Error("Failed to fetch stats");
      const data = await res.json();
      setStats(data.stats);
    } catch (err) {
      console.error(err);
    }
  }, []);

  // Initial load & when filters change
  React.useEffect(() => {
    let ignore = false;
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchTasks(), fetchStats()]);
      if (!ignore) setLoading(false);
    };
    loadData();
    return () => {
      ignore = true;
    };
  }, [fetchTasks, fetchStats]);

  // Create or Update task handler
  const handleSaveTask = async (data: TaskCreateInput) => {
    try {
      if (taskToEdit) {
        // PATCH existing task
        const res = await fetch(`/api/tasks/${taskToEdit.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (!res.ok) throw new Error("Failed to update task");
        toast.success("Task updated successfully");
      } else {
        // POST new task
        const res = await fetch("/api/tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (!res.ok) throw new Error("Failed to create task");
        toast.success("Task created successfully");
      }

      await Promise.all([fetchTasks(), fetchStats()]);
    } catch (err) {
      console.error(err);
      toast.error(taskToEdit ? "Failed to update task" : "Failed to create task");
      throw err;
    }
  };

  // Toggle complete handler
  const handleToggleComplete = async (task: TaskItem) => {
    try {
      const newStatus = task.status === "COMPLETED" ? "TODO" : "COMPLETED";

      // Optimistic update
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t))
      );

      const res = await fetch(`/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        throw new Error("Failed to toggle completion");
      }

      toast.success(
        newStatus === "COMPLETED"
          ? "Task marked as completed! 🎉"
          : "Task moved back to To Do"
      );

      await Promise.all([fetchTasks(), fetchStats()]);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status");
      await fetchTasks();
    }
  };

  // Status dropdown change in table view
  const handleChangeStatus = async (
    task: TaskItem,
    newStatus: TaskStatusType
  ) => {
    try {
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t))
      );

      const res = await fetch(`/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error("Failed to change status");
      toast.success(`Task status changed to ${newStatus.replace("_", " ")}`);
      await Promise.all([fetchTasks(), fetchStats()]);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status");
      await fetchTasks();
    }
  };

  // Delete task confirmation handler
  const handleDeleteTask = async () => {
    if (!taskToDelete) return;
    try {
      const res = await fetch(`/api/tasks/${taskToDelete.id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete task");
      toast.success("Task deleted successfully");
      await Promise.all([fetchTasks(), fetchStats()]);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete task");
      throw err;
    }
  };

  // Open modal triggers
  const handleOpenNewTask = () => {
    setTaskToEdit(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (task: TaskItem) => {
    setTaskToEdit(task);
    setFormOpen(true);
  };

  const handleOpenView = (task: TaskItem) => {
    setSelectedTask(task);
    setDetailOpen(true);
  };

  const handleOpenDelete = (task: TaskItem) => {
    setTaskToDelete(task);
    setDeleteOpen(true);
  };

  const isFiltered = Boolean(
    filters.search || filters.status !== "ALL" || filters.priority !== "ALL"
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <DashboardHeader
        title="Tasks Dashboard"
        description="Organize, prioritize, and monitor your deliverables"
        onNewTaskClick={handleOpenNewTask}
      />

      {/* Statistics Cards */}
      {loading && !stats ? (
        <TaskStatsSkeleton />
      ) : (
        stats && <TaskStatsCards stats={stats} />
      )}

      {/* Filter and Search Bar */}
      <TaskFilters
        filters={filters}
        onFilterChange={setFilters}
        counts={
          stats
            ? {
                all: stats.total,
                todo: stats.todo,
                inProgress: stats.inProgress,
                completed: stats.completed,
              }
            : undefined
        }
      />

      {/* Main Task List Content */}
      {loading ? (
        filters.viewMode === "grid" ? (
          <TaskCardsSkeleton />
        ) : (
          <TaskTableSkeleton />
        )
      ) : tasks.length === 0 ? (
        <TaskEmptyState
          type={isFiltered ? "no-results" : "no-tasks"}
          onNewTaskClick={handleOpenNewTask}
          onResetFilters={() =>
            setFilters({
              search: "",
              status: "ALL",
              priority: "ALL",
              sortBy: "createdAt",
              sortOrder: "desc",
              viewMode: filters.viewMode,
            })
          }
        />
      ) : filters.viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onEdit={handleOpenEdit}
              onView={handleOpenView}
              onDelete={handleOpenDelete}
            />
          ))}
        </div>
      ) : (
        <TaskTable
          tasks={tasks}
          onToggleComplete={handleToggleComplete}
          onChangeStatus={handleChangeStatus}
          onEdit={handleOpenEdit}
          onView={handleOpenView}
          onDelete={handleOpenDelete}
        />
      )}

      {/* Modal Dialogs */}
      <TaskFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={handleSaveTask}
        taskToEdit={taskToEdit}
      />

      <TaskDetailDialog
        task={selectedTask}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onEdit={handleOpenEdit}
        onDelete={handleOpenDelete}
      />

      <TaskDeleteDialog
        task={taskToDelete}
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={handleDeleteTask}
      />
    </div>
  );
}
