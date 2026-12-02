import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { fetchProjects } from "../api/projectApi";
import { fetchAllTasks } from "../api/tasksApi";
import { TaskPriority, TaskStatus } from "../types/TaskResponse";
import type { TaskResponse } from "../types/TaskResponse";
import StatCard from "../components/StatCard";
import {
  FolderIcon,
  ListChecksIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  ClockIcon,
  ArrowRightIcon,
} from "../components/icons";

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return isNaN(date.getTime())
    ? "Invalid date"
    : date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function isOverdue(task: TaskResponse): boolean {
  if (!task.dueDate || task.status === TaskStatus.Done) return false;
  return new Date(task.dueDate).getTime() < Date.now();
}

const priorityLabels: Record<TaskPriority, string> = {
  [TaskPriority.Low]: "Low",
  [TaskPriority.Medium]: "Medium",
  [TaskPriority.High]: "High",
};

const priorityDotClasses: Record<TaskPriority, string> = {
  [TaskPriority.Low]: "bg-gray-400",
  [TaskPriority.Medium]: "bg-amber-500",
  [TaskPriority.High]: "bg-red-500",
};

function Dashboard() {
  const {
    data: projects = [],
    isPending: projectsPending,
    isError: projectsError,
    error: projectsErrorObj,
  } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });

  const {
    data: tasks = [],
    isPending: tasksPending,
    isError: tasksError,
    error: tasksErrorObj,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: fetchAllTasks,
  });

  const isPending = projectsPending || tasksPending;
  const isError = projectsError || tasksError;
  const errorMessage =
    (projectsErrorObj as Error | undefined)?.message ??
    (tasksErrorObj as Error | undefined)?.message ??
    "Something went wrong.";

  const totalProjects = projects.length;
  const totalTasks = tasks.length;

  const todoCount = tasks.filter((t) => t.status === TaskStatus.Todo).length;
  const inProgressCount = tasks.filter(
    (t) => t.status === TaskStatus.InProgress,
  ).length;
  const doneCount = tasks.filter((t) => t.status === TaskStatus.Done).length;
  const overdueCount = tasks.filter(isOverdue).length;

  const completionRate =
    totalTasks === 0 ? 0 : Math.round((doneCount / totalTasks) * 100);

  const priorityCounts: Record<TaskPriority, number> = {
    [TaskPriority.Low]: tasks.filter((t) => t.priority === TaskPriority.Low)
      .length,
    [TaskPriority.Medium]: tasks.filter(
      (t) => t.priority === TaskPriority.Medium,
    ).length,
    [TaskPriority.High]: tasks.filter((t) => t.priority === TaskPriority.High)
      .length,
  };

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  const upcomingTasks = [...tasks]
    .filter((t) => t.status !== TaskStatus.Done && t.dueDate)
    .sort(
      (a, b) =>
        new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime(),
    )
    .slice(0, 5);

  const pct = (count: number) => (totalTasks === 0 ? 0 : (count / totalTasks) * 100);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-500">
            An overview of your projects and tasks.
          </p>
        </div>

        {isPending ? (
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-gray-500">
            Loading dashboard...
          </div>
        ) : isError ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
            <p className="font-medium">Failed to load dashboard data</p>
            <p className="mt-1 text-sm">{errorMessage}</p>
          </div>
        ) : (
          <>
            {/* Stat cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Total Projects"
                value={totalProjects}
                icon={FolderIcon}
                tone="blue"
              />
              <StatCard
                label="Total Tasks"
                value={totalTasks}
                icon={ListChecksIcon}
                tone="blue"
              />
              <StatCard
                label="Completed"
                value={doneCount}
                icon={CheckCircleIcon}
                tone="green"
                hint={`${completionRate}% completion rate`}
              />
              <StatCard
                label="Overdue"
                value={overdueCount}
                icon={AlertTriangleIcon}
                tone={overdueCount > 0 ? "red" : "amber"}
              />
            </div>

            {/* Progress + completion */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
                <h2 className="text-lg font-semibold text-gray-900">
                  Task Progress
                </h2>

                {totalTasks === 0 ? (
                  <p className="mt-4 text-sm text-gray-500">
                    No tasks yet. Create a task to see progress here.
                  </p>
                ) : (
                  <>
                    <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="bg-gray-400"
                        style={{ width: `${pct(todoCount)}%` }}
                        title={`To Do: ${todoCount}`}
                      />
                      <div
                        className="bg-blue-500"
                        style={{ width: `${pct(inProgressCount)}%` }}
                        title={`In Progress: ${inProgressCount}`}
                      />
                      <div
                        className="bg-green-500"
                        style={{ width: `${pct(doneCount)}%` }}
                        title={`Done: ${doneCount}`}
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap gap-5 text-sm">
                      <span className="flex items-center gap-2 text-gray-600">
                        <span className="h-2.5 w-2.5 rounded-full bg-gray-400" />
                        To Do ({todoCount})
                      </span>
                      <span className="flex items-center gap-2 text-gray-600">
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                        In Progress ({inProgressCount})
                      </span>
                      <span className="flex items-center gap-2 text-gray-600">
                        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                        Done ({doneCount})
                      </span>
                    </div>

                    <div className="mt-6 border-t border-gray-100 pt-5">
                      <h3 className="text-sm font-semibold text-gray-700">
                        By Priority
                      </h3>

                      <div className="mt-3 space-y-3">
                        {(
                          [
                            TaskPriority.High,
                            TaskPriority.Medium,
                            TaskPriority.Low,
                          ] as const
                        ).map((priority) => (
                          <div key={priority} className="flex items-center gap-3">
                            <span className="w-20 shrink-0 text-xs font-medium text-gray-500">
                              {priorityLabels[priority]}
                            </span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                              <div
                                className={`h-full rounded-full ${priorityDotClasses[priority]}`}
                                style={{
                                  width: `${pct(priorityCounts[priority])}%`,
                                }}
                              />
                            </div>
                            <span className="w-6 shrink-0 text-right text-xs text-gray-500">
                              {priorityCounts[priority]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
                <h2 className="self-start text-lg font-semibold text-gray-900">
                  Completion Rate
                </h2>

                <div
                  className="mt-6 flex h-36 w-36 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(#2563eb ${completionRate * 3.6}deg, #e5e7eb 0deg)`,
                  }}
                >
                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white">
                    <span className="text-2xl font-bold text-gray-900">
                      {completionRate}%
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm text-gray-500">
                  {doneCount} of {totalTasks} tasks completed
                </p>
              </div>
            </div>

            {/* Recent projects + upcoming tasks */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Recent Projects
                  </h2>
                  <Link
                    to="/projects"
                    className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    View all
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {recentProjects.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No projects yet. Create your first project to get started.
                  </p>
                ) : (
                  <ul className="divide-y divide-gray-100">
                    {recentProjects.map((project) => (
                      <li key={project.id} className="py-3 first:pt-0 last:pb-0">
                        <Link
                          to={`/projects/${project.id}`}
                          className="flex items-center justify-between gap-3 rounded-lg px-2 py-1 hover:bg-gray-50"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-medium text-gray-900">
                              {project.name}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                              {project.description ?? "No description"}
                            </p>
                          </div>
                          <span className="shrink-0 text-xs text-gray-400">
                            {formatDate(project.createdAt)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                  <ClockIcon className="h-5 w-5 text-gray-400" />
                  <h2 className="text-lg font-semibold text-gray-900">
                    Upcoming Tasks
                  </h2>
                </div>

                {upcomingTasks.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    Nothing due soon. You&apos;re all caught up!
                  </p>
                ) : (
                  <ul className="divide-y divide-gray-100">
                    {upcomingTasks.map((task) => {
                      const overdue = isOverdue(task);
                      return (
                        <li key={task.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                          <div className="min-w-0">
                            <p className="truncate font-medium text-gray-900">
                              {task.title}
                            </p>
                            <span
                              className={`mt-1 inline-flex items-center gap-1 text-xs ${
                                overdue ? "text-red-600" : "text-gray-500"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${priorityDotClasses[task.priority]}`}
                              />
                              Due {formatDate(task.dueDate!)}
                              {overdue && " · Overdue"}
                            </span>
                          </div>

                          <Link
                            to={`/projects/${task.projectId}`}
                            className="shrink-0 text-xs font-medium text-blue-600 hover:text-blue-700"
                          >
                            View
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
