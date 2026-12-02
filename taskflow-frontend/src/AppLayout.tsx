import { NavLink, Outlet } from "react-router-dom";

const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
  `block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
    isActive
      ? "bg-blue-600 text-white"
      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
  }`;

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="flex w-64 shrink-0 flex-col border-r border-gray-200 bg-white">
        <div className="flex items-center gap-2 px-6 py-6 text-xl font-bold text-gray-900">
          <span className="text-blue-600">◆</span>
          <span>TaskFlow</span>
        </div>

        <nav
          className="flex flex-col gap-1 px-4"
          aria-label="Main navigation"
        >
          <NavLink to="/dashboard" className={navLinkClasses}>
            Dashboard
          </NavLink>

          <NavLink to="/projects" className={navLinkClasses}>
            Projects
          </NavLink>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-gray-200 bg-white px-6 py-4">
          <h1 className="text-lg font-semibold text-gray-900">Workspace</h1>
        </header>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
