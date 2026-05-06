import { useEffect, useState } from "react";
import axios from "axios";
import useAuthStore from "../../store/useAuthStore";

export default function ContractorDashboard() {
  const { token } = useAuthStore();
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/complaints/assigned/me`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setJobs(res.data.complaints);
    };

    fetchJobs();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <h1 className="mb-8 text-5xl font-black">Work Orders</h1>

      <div className="space-y-4">
        {jobs.map((job) => (
          <div key={job._id} className="glass rounded-[28px] p-6">
            <h3 className="text-xl font-bold">{job.title}</h3>
            <p className="mt-2 text-slate-400">{job.description}</p>

            <span className="mt-4 inline-block rounded-full bg-cyan-400/20 px-4 py-2 text-cyan-300 capitalize">
              {job.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
