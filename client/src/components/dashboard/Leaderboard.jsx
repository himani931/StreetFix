import { useEffect, useState } from "react";
import axios from "axios";
import { Trophy, Medal, Award } from "lucide-react";

export default function Leaderboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchBoard = async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/leaderboard`,
      );
      setUsers(res.data.users);
    };

    fetchBoard();
  }, []);

  const badge = (i) => {
    if (i === 0) return <Trophy className="text-yellow-300" />;
    if (i === 1) return <Medal className="text-slate-300" />;
    if (i === 2) return <Award className="text-orange-300" />;
    return <span className="font-bold">#{i + 1}</span>;
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-5xl font-black">Civic Leaderboard</h1>

        <div className="space-y-4">
          {users.map((user, i) => (
            <div
              key={user._id}
              className="glass flex items-center justify-between rounded-[28px] p-6"
            >
              <div className="flex items-center gap-5">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/5">
                  {badge(i)}
                </div>

                <img
                  src={
                    user.avatar ||
                    `https://ui-avatars.com/api/?name=${user.name}`
                  }
                  className="h-14 w-14 rounded-2xl"
                />

                <div>
                  <h3 className="text-xl font-bold">{user.name}</h3>
                  <p className="text-slate-400 capitalize">{user.role}</p>
                </div>
              </div>

              <div className="text-right">
                <h3 className="text-3xl font-black text-cyan-300">
                  {user.trustScore}
                </h3>
                <p className="text-slate-400">Trust Score</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
