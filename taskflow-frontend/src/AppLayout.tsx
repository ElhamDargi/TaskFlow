import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { MenuIcon, XIcon } from "./components/icons";

const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
  `block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
    isActive
      ? "bg-blue-600 text-white"
      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
  }`;

export default function AppLayout() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Close on Escape, consistent with the Modal component's behavior.
  useEffect(() => {
    if (!isNavOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsNavOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isNavOpen]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile backdrop */}
      {isNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 -translate-x-full flex-col border-r border-gray-200 bg-white transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          isNavOpen ? "translate-x-0" : ""
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <div className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <span className="text-blue-600">◆</span>
            <span>TaskFlow</span>
          </div>

          <button
            type="button"
            onClick={() => setIsNavOpen(false)}
            aria-label="Close navigation"
            className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-4" aria-label="Main navigation">
          <NavLink
            to="/dashboard"
            className={navLinkClasses}
            onClick={() => setIsNavOpen(false)}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/projects"
            className={navLinkClasses}
            onClick={() => setIsNavOpen(false)}
          >
            Projects
          </NavLink>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => setIsNavOpen(true)}
            aria-label="Open navigation"
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <h1 className="text-lg font-semibold text-gray-900">Workspace</h1>
        </header>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

