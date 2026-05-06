import { useEffect, useState } from "react";
import api from "../../lib/axios";
import { Trophy } from "lucide-react";

export default function LeaderboardPanel() {
  const [wards, setWards] = useState([]);

  useEffect(() => {
    api
      .get("/api/analytics/leaderboard")
      .then((res) => setWards(res.data.wards));
  }, []);

  return (
    <div className="glass rounded-[32px] p-6">
      <div className="mb-5 flex items-center gap-2">
        <Trophy className="text-yellow-300" />
        <h3 className="text-xl font-black">Ward Leaderboard</h3>
      </div>

      <div className="space-y-3">
        {wards.map((w, i) => (
          <div
            key={w._id}
            className="flex items-center justify-between rounded-2xl bg-white/5 p-4"
          >
            <span>
              #{i + 1} {w._id}
            </span>

            <span className="text-cyan-300">
              {w.verified}/{w.total}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
