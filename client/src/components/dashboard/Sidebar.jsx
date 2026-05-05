import {
  LayoutDashboard,
  MapPinned,
  ClipboardList,
  Bell,
  Trophy,
  Settings,
  LogOut,
  Wrench,
  Shield,
  Users,
} from "lucide-react";
import useAuthStore from "../../store/useAuthStore";

export default function Sidebar() {
  const { logout, user } = useAuthStore();

  const role = user?.role || "citizen";

  const roleMenus = {
    citizen: [
      { icon: LayoutDashboard, label: "Dashboard" },
      { icon: MapPinned, label: "Report Issue" },
      { icon: ClipboardList, label: "My Complaints" },
      { icon: Trophy, label: "Leaderboard" },
      { icon: Bell, label: "Notifications" },
      { icon: Settings, label: "Settings" },
    ],

    officer: [
      { icon: LayoutDashboard, label: "Dashboard" },
      { icon: ClipboardList, label: "Assigned Issues" },
      { icon: Shield, label: "Approvals" },
      { icon: Bell, label: "Escalations" },
      { icon: Settings, label: "Settings" },
    ],

    contractor: [
      { icon: LayoutDashboard, label: "Dashboard" },
      { icon: Wrench, label: "Work Orders" },
      { icon: ClipboardList, label: "Completed Jobs" },
      { icon: Bell, label: "Updates" },
      { icon: Settings, label: "Settings" },
    ],

    admin: [
      { icon: LayoutDashboard, label: "Dashboard" },
      { icon: Users, label: "Users" },
      { icon: Trophy, label: "Analytics" },
      { icon: Bell, label: "System Alerts" },
      { icon: Settings, label: "Settings" },
    ],
  };

  const menu = roleMenus[role] || roleMenus.citizen;

  return (
    <aside className="glass hidden w-[280px] flex-col border-r border-white/10 lg:flex">
      <div className="border-b border-white/10 p-8">
        <h1 className="text-3xl font-black">
          Fix<span className="text-cyan-300">My</span>Street
        </h1>

        <span className="mt-4 inline-block rounded-full bg-cyan-400/15 px-4 py-2 text-sm capitalize text-cyan-300">
          {role}
        </span>
      </div>

      <div className="flex-1 space-y-2 p-5">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className="flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="p-5">
        <button
          onClick={logout}
          className="flex w-full items-center gap-4 rounded-2xl bg-red-500/15 px-5 py-4 text-red-300"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
