import ErrorDemo from "../common/error-demo";
import { ThemeToggle } from "../common/theme-toggle";
import { SidebarTrigger } from "../ui/sidebar";

export function Navbar() {
  return (
    <nav className="w-full h-16 bg-sidebar border-b border-sidebar-border p-4 flex justify-between items-center sticky top-0 z-10">
      <div className="flex items-center">
        <SidebarTrigger className="mr-2 h-8 w-8" />
      </div>
      <div className="flex items-center gap-2">
        <ErrorDemo />
        <ThemeToggle />
      </div>
    </nav>
  );
}
