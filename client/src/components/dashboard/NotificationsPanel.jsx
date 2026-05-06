import { useEffect, useState } from "react";
import axios from "axios";
import { Bell } from "lucide-react";
import useAuthStore from "../../store/useAuthStore";

export default function NotificationsPanel() {
  const { token } = useAuthStore();
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/notifications`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setData(res.data.notifications));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <h1 className="mb-8 flex items-center gap-3 text-5xl font-black">
        <Bell className="text-cyan-300" />
        Notifications
      </h1>

      <div className="space-y-4">
        {data.map((n) => (
          <div key={n._id} className="glass rounded-[28px] p-6">
            <h3 className="font-bold">{n.title}</h3>
            <p className="mt-2 text-slate-400">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
