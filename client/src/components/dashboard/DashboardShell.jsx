import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import StatsCard from "./StatsCard";
import LiveMap from "./LiveMap";
import TrendingComplaints from "./TrendingComplaints";

export default function DashboardShell() {
  return (
    <div className="flex min-h-screen bg-[#020617] text-white">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-10">
        <Topbar />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="Open Issues"
            value="124"
            color="text-cyan-300"
            sub="12 new today"
          />

          <StatsCard
            title="Resolved"
            value="842"
            color="text-emerald-300"
            sub="+8.4%"
          />

          <StatsCard
            title="Avg Fix Time"
            value="18h"
            color="text-orange-300"
            sub="Fast response"
          />

          <StatsCard
            title="Citizen Score"
            value="96%"
            color="text-purple-300"
            sub="Excellent"
          />
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          <div className="glass rounded-[32px] p-6 xl:col-span-2">
            <h3 className="mb-6 text-2xl font-black">Live Civic Map</h3>

            <LiveMap />
          </div>

          <TrendingComplaints />
        </div>
      </main>
    </div>
  );
}
