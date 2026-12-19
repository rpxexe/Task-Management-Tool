import { connection, NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TaskStatus, TaskPriority } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
  await connection();
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const now = new Date();

    const [
      totalTasks,
      completedTasks,
      inProgressTasks,
      todoTasks,
      overdueTasks,
      urgentTasks,
      highTasks,
      mediumTasks,
      lowTasks,
      recentTasks,
    ] = await Promise.all([
      prisma.task.count({ where: { userId } }),
      prisma.task.count({ where: { userId, status: TaskStatus.COMPLETED } }),
      prisma.task.count({ where: { userId, status: TaskStatus.IN_PROGRESS } }),
      prisma.task.count({ where: { userId, status: TaskStatus.TODO } }),
      prisma.task.count({
        where: {
          userId,
          status: { not: TaskStatus.COMPLETED },
          dueDate: { lt: now },
        },
      }),
      prisma.task.count({ where: { userId, priority: TaskPriority.URGENT } }),
      prisma.task.count({ where: { userId, priority: TaskPriority.HIGH } }),
      prisma.task.count({ where: { userId, priority: TaskPriority.MEDIUM } }),
      prisma.task.count({ where: { userId, priority: TaskPriority.LOW } }),
      prisma.task.findMany({
        where: { userId },
        orderBy: { updatedAt: "desc" },
        take: 5,
      }),
    ]);

    const completionRate =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return NextResponse.json({
      stats: {
        total: totalTasks,
        completed: completedTasks,
        inProgress: inProgressTasks,
        todo: todoTasks,
        overdue: overdueTasks,
        completionRate,
        byPriority: {
          urgent: urgentTasks,
          high: highTasks,
          medium: mediumTasks,
          low: lowTasks,
        },
        recentTasks,
      },
    });
  } catch (error) {
    console.error("Error fetching task statistics:", error);
    return NextResponse.json(
      { error: "Failed to fetch task statistics" },
      { status: 500 },
    );
  }
}
