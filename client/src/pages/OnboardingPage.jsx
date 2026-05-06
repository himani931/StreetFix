import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";
import api from "../lib/axios";

export default function OnboardingPage() {
  const { user, token, setUser } = useAuthStore();
  const navigate = useNavigate();

  const [role, setRole] = useState("citizen");
  const [ward, setWard] = useState("");

  const submit = async () => {
    const res = await api.put(
      "/api/auth/onboarding",
      {
        role,
        ward,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    setUser(res.data.user);
    navigate("/dashboard");
  };

  return (
    <div className="grid min-h-screen place-items-center bg-slate-950 p-6 text-white">
      <div className="glass w-full max-w-xl rounded-[32px] p-8">
        <h1 className="mb-2 text-4xl font-black">
          Welcome {user?.name?.split(" ")[0]}
        </h1>

        <p className="mb-8 text-slate-400">Complete profile setup</p>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="mb-5 w-full rounded-2xl bg-slate-900 p-4 text-white outline-none"
        >
          <option value="citizen">Citizen</option>
          <option value="officer">Officer</option>
          <option value="contractor">Contractor</option>
          <option value="admin">Admin</option>
        </select>

        <input
          value={ward}
          onChange={(e) => setWard(e.target.value)}
          placeholder="Ward / Area"
          className="mb-6 w-full rounded-2xl bg-white/5 p-4 outline-none"
        />

        <button
          onClick={submit}
          className="w-full rounded-2xl bg-cyan-400 py-4 font-bold text-black"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
