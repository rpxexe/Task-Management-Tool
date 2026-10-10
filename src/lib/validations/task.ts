import { z } from "zod";

export const taskStatusEnum = z.enum(["TODO", "IN_PROGRESS", "COMPLETED"]);
export const taskPriorityEnum = z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]);

export const taskCreateSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(120, "Title must not exceed 120 characters"),
  description: z
    .string()
    .max(1000, "Description must not exceed 1000 characters")
    .optional()
    .nullable(),
  status: taskStatusEnum,
  priority: taskPriorityEnum,
  dueDate: z
    .string()
    .optional()
    .nullable(),
  tags: z
    .string()
    .max(100, "Tags must not exceed 100 characters")
    .optional()
    .nullable(),
});

export const taskUpdateSchema = taskCreateSchema.partial().extend({
  completedAt: z.string().optional().nullable(),
});

export type TaskCreateInput = z.infer<typeof taskCreateSchema>;
export type TaskUpdateInput = z.infer<typeof taskUpdateSchema>;
