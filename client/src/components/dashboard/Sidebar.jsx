import {
  LayoutDashboard,
  MapPinned,
  ClipboardList,
  Bell,
  Trophy,
  Settings,
  LogOut,
  BarChart3,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import useAuthStore from "../../store/useAuthStore";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuthStore();

  const menu = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: Trophy,
      label: "Leaderboard",
      path: "/leaderboard",
    },
    {
      icon: Bell,
      label: "Notifications",
      path: "/notifications",
    },
    {
      icon: BarChart3,
      label: "Analytics",
      path: "/analytics",
    },
    {
      icon: MapPinned,
      label: "Report Issue",
      path: "/dashboard",
    },
    {
      icon: ClipboardList,
      label: "My Complaints",
      path: "/dashboard",
    },
    {
      icon: Settings,
      label: "Settings",
      path: "/dashboard",
    },
  ];

  return (
    <aside className="glass hidden w-[280px] flex-col border-r border-white/10 lg:flex">
      <div className="border-b border-white/10 p-8">
        <h1 className="text-3xl font-black text-white">
          Fix<span className="text-cyan-300">My</span>Street
        </h1>
      </div>

      <div className="flex-1 space-y-2 p-5">
        {menu.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;

          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 transition ${
                active
                  ? "bg-cyan-400 text-black font-bold"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="p-5">
        <button
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="flex w-full items-center gap-4 rounded-2xl bg-red-500/15 px-5 py-4 text-red-300"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}
