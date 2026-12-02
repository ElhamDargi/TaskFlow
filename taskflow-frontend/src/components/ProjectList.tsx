import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { fetchProjects } from "../api/projectApi";
import { useState } from "react";
import CreateProjectModal from "./CreateProjectModal";

function formatDate(dateString: string): string {
  const date = new Date(dateString);

  return isNaN(date.getTime()) ? "Invalid date" : date.toLocaleString();
}

function ProjectList() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data: projects = [],
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Projects
          </h1>
          <p className="mt-2 text-gray-500">View and manage your projects.</p>
        </div>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="mb-6 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          + New Project
        </button>
        {isPending ? (
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-gray-500">
            Loading projects...
          </div>
        ) : isError ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
            <p className="font-medium">Failed to load projects</p>
            <p className="mt-1 text-sm">{error.message}</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <h2 className="text-lg font-semibold text-gray-900">
              No projects found
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              There are no projects to display yet.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {projects.map((project) => (
              <li
                key={project.id}
                className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6"
              >
                <h2 className="text-xl font-semibold text-gray-900">
                  {project.name}
                </h2>

                <p className="mt-2 text-gray-600">
                  {project.description ?? "No description"}
                </p>

                <p className="mt-4 text-sm text-gray-400">
                  Created At: {formatDate(project.createdAt)}
                </p>

                <Link
                  to={`/projects/${project.id}`}
                  className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  View Details
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {isModalOpen && <CreateProjectModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}

export default ProjectList;
