"use client";

import * as React from "react";
import { Search, X, LayoutGrid, List, ArrowUpDown, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface FilterState {
  search: string;
  status: string;
  priority: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
  viewMode: "grid" | "table";
}

interface TaskFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  counts?: {
    all: number;
    todo: number;
    inProgress: number;
    completed: number;
  };
}

export function TaskFilters({
  filters,
  onFilterChange,
  counts,
}: TaskFiltersProps) {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, search: e.target.value });
  };

  const handleClearSearch = () => {
    onFilterChange({ ...filters, search: "" });
  };

  return (
    <div className="space-y-3">
      {/* Search & Action Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={filters.search}
            onChange={handleSearchChange}
            placeholder="Search by title, description, or tags..."
            className="pl-9 pr-9 text-sm h-9 bg-card"
          />
          {filters.search && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Priority, Sort, and View Mode */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-between sm:justify-end">
          {/* Priority filter */}
          <Select
            value={filters.priority}
            onValueChange={(val) => {
              if (val) {
                onFilterChange({ ...filters, priority: val });
              }
            }}
          >
            <SelectTrigger className="h-9 w-32 text-xs bg-card">
              <Filter className="h-3.5 w-3.5 mr-1 text-muted-foreground" />
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL" className="text-xs">
                All Priorities
              </SelectItem>
              <SelectItem value="LOW" className="text-xs">
                Low
              </SelectItem>
              <SelectItem value="MEDIUM" className="text-xs">
                Medium
              </SelectItem>
              <SelectItem value="HIGH" className="text-xs">
                High
              </SelectItem>
              <SelectItem value="URGENT" className="text-xs">
                Urgent
              </SelectItem>
            </SelectContent>
          </Select>

          {/* Sort By */}
          <Select
            value={`${filters.sortBy}-${filters.sortOrder}`}
            onValueChange={(val) => {
              if (val) {
                const [sortBy, sortOrder] = val.split("-");
                onFilterChange({
                  ...filters,
                  sortBy,
                  sortOrder: sortOrder as "asc" | "desc",
                });
              }
            }}
          >
            <SelectTrigger className="h-9 w-36 text-xs bg-card">
              <ArrowUpDown className="h-3.5 w-3.5 mr-1 text-muted-foreground" />
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="createdAt-desc" className="text-xs">
                Newest First
              </SelectItem>
              <SelectItem value="createdAt-asc" className="text-xs">
                Oldest First
              </SelectItem>
              <SelectItem value="dueDate-asc" className="text-xs">
                Due Date (Earliest)
              </SelectItem>
              <SelectItem value="dueDate-desc" className="text-xs">
                Due Date (Latest)
              </SelectItem>
              <SelectItem value="title-asc" className="text-xs">
                Title (A-Z)
              </SelectItem>
            </SelectContent>
          </Select>

          {/* View Mode Toggle */}
          <div className="flex items-center border border-border rounded-lg bg-card p-0.5">
            <Button
              variant={filters.viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8 rounded-md"
              onClick={() => onFilterChange({ ...filters, viewMode: "grid" })}
              title="Grid view"
              aria-label="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={filters.viewMode === "table" ? "secondary" : "ghost"}
              size="icon"
              className="h-8 w-8 rounded-md"
              onClick={() => onFilterChange({ ...filters, viewMode: "table" })}
              title="Table view"
              aria-label="Table view"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center justify-between border-b border-border/80 pb-2 overflow-x-auto">
        <Tabs
          value={filters.status}
          onValueChange={(val) => onFilterChange({ ...filters, status: val })}
          className="w-full sm:w-auto"
        >
          <TabsList className="bg-muted/60 p-1 h-9">
            <TabsTrigger value="ALL" className="text-xs px-3">
              All Tasks
              {counts && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] bg-background text-muted-foreground">
                  {counts.all}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="TODO" className="text-xs px-3">
              To Do
              {counts && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] bg-background text-muted-foreground">
                  {counts.todo}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="IN_PROGRESS" className="text-xs px-3">
              In Progress
              {counts && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] bg-background text-muted-foreground">
                  {counts.inProgress}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="COMPLETED" className="text-xs px-3">
              Completed
              {counts && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] bg-background text-muted-foreground">
                  {counts.completed}
                </span>
              )}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
