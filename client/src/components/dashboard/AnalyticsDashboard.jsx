import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

const data = [
  { name: "Resolved", value: 48 },
  { name: "In Progress", value: 27 },
  { name: "Reported", value: 18 },
  { name: "Overdue", value: 7 },
];

export default function AnalyticsDashboard() {
  return (
    <div className="glass rounded-[30px] p-8">
      <h2 className="mb-8 text-3xl font-black">Analytics</h2>

      <div className="h-[420px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" outerRadius={150} label>
              {data.map((_, i) => (
                <Cell key={i} />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
