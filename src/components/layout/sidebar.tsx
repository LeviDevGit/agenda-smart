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
    <aside className="bg-popover min-h-full py-6 flex flex-col gap-8">
      <div className="flex gap-3 px-6 items-center">
        <div className="p-2 bg-primary rounded">
          <CalendarRangeIcon className="text-primary-foreground" />
        </div>
        <div className="text-center">
          <h1 className="text-primary font-bold tracking-tight text-3xl">
            AgendaSmart
          </h1>
          <h2 className="text-sm text-[#c7c4d7] font-semibold">
            Agendamento Corporativo
          </h2>
        </div>
      </div>
      <div className="flex flex-col justify-between h-full">
        <nav>
          <ul className="flex flex-col gap-1">
            {navItems.map((navLink) => (
              <li key={navLink.name}>
                <Link
                  href={navLink.href}
                  className={
                    navLink.active
                      ? "flex items-center gap-3 px-4 py-3 text-primary bg-secondary/20 border-l-2 border-primary active:scale-95 transition-transform w-full"
                      : "flex items-center gap-3 px-4 py-3 text-[#c7c4d7] hover:text-foreground hover:bg-sidebar-accent duration-200 active:scale-95 transition-transform w-full"
                  }
                >
                  <navLink.icon /> {navLink.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="px-4">
          <div className="flex items-center gap-3 border border-sidebar-border rounded-lg bg-card hover:bg-[#393841] transition-colors px-4 py-3 cursor-pointer">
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
