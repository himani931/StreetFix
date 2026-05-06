import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import AnalyticsDashboard from "../components/dashboard/AnalyticsDashboard";

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-10">
        <Topbar />
        <AnalyticsDashboard />
      </main>
    </div>
  );
}
