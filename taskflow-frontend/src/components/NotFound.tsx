import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-6 py-20 text-center">
      <h1 className="text-3xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-2 text-gray-500">
        The page you are looking for doesn&apos;t exist or hasn&apos;t been
        built yet.
      </p>
      <Link
        to="/projects"
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        Back to Projects
      </Link>
    </div>
  );
}

export default NotFound;
