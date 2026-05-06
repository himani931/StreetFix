import { useEffect, useState } from "react";
import axios from "axios";
import useAuthStore from "../../store/useAuthStore";

export default function OfficerDashboard() {
  const { token } = useAuthStore();
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const fetchIssues = async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/complaints/assigned/me`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setIssues(res.data.complaints);
    };

    fetchIssues();
  }, []);

  const updateStatus = async (id, status) => {
    await axios.put(
      `${import.meta.env.VITE_API_URL}/api/complaints/${id}/status`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    setIssues((prev) => prev.map((x) => (x._id === id ? { ...x, status } : x)));
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <h1 className="mb-8 text-5xl font-black">Officer Queue</h1>

      <div className="space-y-4">
        {issues.map((item) => (
          <div key={item._id} className="glass rounded-[28px] p-6">
            <h3 className="text-xl font-bold">{item.title}</h3>

            <p className="mt-2 text-slate-400">{item.description}</p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => updateStatus(item._id, "in-progress")}
                className="rounded-xl bg-yellow-500 px-4 py-2 font-bold text-black"
              >
                Start
              </button>

              <button
                onClick={() => updateStatus(item._id, "resolved")}
                className="rounded-xl bg-green-500 px-4 py-2 font-bold text-black"
              >
                Resolve
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
