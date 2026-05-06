import { useEffect, useState } from "react";
import api from "../../lib/axios";
import { ClipboardCheck } from "lucide-react";

export default function OfficerBoard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    api
      .get("/api/officer/assigned", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setData(res.data.complaints))
      .catch(() => {});
  }, []);

  return (
    <div className="glass rounded-[32px] p-6">
      <div className="mb-5 flex items-center gap-2">
        <ClipboardCheck className="text-emerald-300" />
        <h3 className="text-xl font-black">Assigned Issues</h3>
      </div>

      <div className="space-y-3">
        {data.length === 0 && (
          <div className="rounded-2xl bg-white/5 p-4 text-slate-400">
            No assigned tickets
          </div>
        )}

        {data.slice(0, 4).map((item) => (
          <div key={item._id} className="rounded-2xl bg-white/5 p-4">
            <h4 className="font-bold">{item.title}</h4>
            <p className="mt-1 text-sm capitalize text-slate-400">
              {item.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
