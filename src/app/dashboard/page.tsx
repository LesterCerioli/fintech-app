import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from " recharts";

interface Transaction {
  name: string;
  uv: number;
  pv: number;
  amt: number;
}

const transactions: Transaction[] = [
  { name: "Deposit", uv: 400, pv: 2400, amt: 5000 },
  { name: "Withdrawal", uv: 300, pv: 1398, amt: 2000 },
  { name: "Transfer", uv: 200, pv: 980, amt: 1500 },
  { name: "Payment", uv: 278, pv: 3900, amt: 3500 },
  { name: "Fee", uv: 180, pv: 1980, amt: 500 },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <BarChart data={transactions} margin={{ top: 20, right: 30, left: 0, bottom: 50 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" tick={({ value: v }) => `<tspan key={v}>{v}</tspan>` } className="text-sm" />
        <YAxis className="text-sm" />
        <Tooltip formatter={(entry) => `${entry.name}: $${entry.amt}`} />
        <Legend bottom />
        <CartesianGrid strokeDasharray="3 3" />
        <Bar dataKey="uv" fill="#8884d8" name="Transactions" />
        <Bar dataKey="pv" fill="#82ca9e" name="Amount" />
        <Bar dataKey="amt" fill="#ffc658" name="Amount" />
      </BarChart>
    </div>
  );
}