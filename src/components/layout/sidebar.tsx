import {
  BriefcaseIcon,
  CalendarIcon,
  CalendarRangeIcon,
  CogIcon,
  LayoutDashboardIcon,
  UsersIcon,
} from "lucide-react";
import { Avatar } from "../ui/avatar";
import Link from "next/link";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboardIcon, active: true },
  { name: "Calendar", href: "/calendar", icon: CalendarIcon, active: false },
  { name: "Services", href: "/services", icon: BriefcaseIcon, active: false },
  { name: "Customers", href: "/customers", icon: UsersIcon, active: false },
  { name: "Settings", href: "/settings", icon: CogIcon, active: false },
];

function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen flex-col gap-8 bg-popover py-6">
      <div className="flex items-center gap-3 px-6">
        <div className="rounded bg-primary p-2">
          <CalendarRangeIcon className="text-primary-foreground" />
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-primary">
            AgendaSmart
          </h1>
          <h2 className="text-sm font-semibold text-[#c7c4d7]">
            Agendamento Corporativo
          </h2>
        </div>
      </div>
      <div className="flex h-full flex-col justify-between">
        <nav>
          <ul className="flex flex-col gap-1">
            {navItems.map((navLink) => (
              <li key={navLink.name}>
                <Link
                  href={navLink.href}
                  className={
                    navLink.active
                      ? "flex w-full items-center gap-3 border-l-2 border-primary bg-secondary/20 px-4 py-3 text-primary transition-transform active:scale-95"
                      : "flex w-full items-center gap-3 px-4 py-3 text-[#c7c4d7] transition-transform duration-200 hover:bg-sidebar-accent hover:text-foreground active:scale-95"
                  }
                >
                  <navLink.icon /> {navLink.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="px-4">
          <div className="flex cursor-pointer items-center gap-3 rounded-lg border border-sidebar-border bg-card px-4 py-3 transition-colors hover:bg-[#393841]">
            <Avatar />
            <div>
              <h2>Admin User</h2>
              <h3>admin@agendasmart.io</h3>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
