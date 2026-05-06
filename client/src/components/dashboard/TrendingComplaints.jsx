import { useEffect, useState } from "react";
import axios from "axios";
import { ThumbsUp, Clock3, Flame } from "lucide-react";
import toast from "react-hot-toast";
import useAuthStore from "../../store/useAuthStore";
import ComplaintDetailsModal from "./ComplaintDetailsModal";
import useMapStore from "../../store/useMapStore";

function getRemaining(dueDate) {
  const diff = new Date(dueDate).getTime() - Date.now();

  if (diff <= 0) return { text: "OVERDUE", overdue: true };

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

  return {
    text: `${days}d ${hours}h left`,
    overdue: false,
  };
}

export default function TrendingComplaints() {
  const { token } = useAuthStore();
  const { setFocusComplaint } = useMapStore();

  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  const fetchComplaints = async () => {
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/complaints`,
    );

    const sorted = res.data.complaints.sort((a, b) => b.votes - a.votes);

    setData(sorted.slice(0, 5));
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const vote = async (id) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/complaints/${id}/vote`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success("Supported issue");
      fetchComplaints();
    } catch {
      toast.error("Already voted");
    }
  };

  return (
    <>
      <div className="glass rounded-[32px] p-6">
        <div className="mb-6 flex items-center gap-3">
          <Flame className="text-orange-300" />
          <h3 className="text-2xl font-black">Trending Complaints</h3>
        </div>

        <div className="space-y-4">
          {data.map((item) => {
            const remaining = getRemaining(item.dueDate);

            return (
              <div
                key={item._id}
                onClick={() => {
                  setSelected(item);
                  setFocusComplaint(item);
                }}
                className="cursor-pointer rounded-[26px] bg-white/5 p-5 transition hover:bg-white/10"
              >
                <h4 className="font-bold">{item.title}</h4>

                <p className="mt-1 text-sm capitalize text-slate-400">
                  {item.category}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div
                    className={`flex items-center gap-2 text-sm ${
                      remaining.overdue ? "text-red-300" : "text-slate-400"
                    }`}
                  >
                    <Clock3 size={16} />
                    {remaining.text}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      vote(item._id);
                    }}
                    className="flex items-center gap-2 rounded-full bg-cyan-400/15 px-4 py-2 text-cyan-300"
                  >
                    <ThumbsUp size={16} />
                    {item.votes}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ComplaintDetailsModal
        open={!!selected}
        complaint={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
