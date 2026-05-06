import { useEffect, useState } from "react";
import api from "../../lib/axios";
import ComplaintTimelineModal from "./ComplaintTimelineModal";

export default function MyComplaints() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.get("/api/complaints").then((res) => {
      setData(res.data.complaints);
    });
  }, []);

  return (
    <>
      <div className="glass rounded-[32px] p-6">
        <h3 className="mb-6 text-2xl font-black">Complaint Journey</h3>

        <div className="space-y-4">
          {data.slice(0, 6).map((item) => (
            <button
              key={item._id}
              onClick={() => setSelected(item)}
              className="block w-full rounded-[24px] bg-white/5 p-5 text-left transition hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold">{item.title}</h4>

                <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs text-cyan-300 capitalize">
                  {item.status}
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-400">
                Click to see full timeline
              </p>
            </button>
          ))}
        </div>
      </div>

      <ComplaintTimelineModal
        open={!!selected}
        complaint={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
