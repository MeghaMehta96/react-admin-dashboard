'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Replace with real API data in production
const MOCK_DATA = [
  { month: 'Oct', revenue: 18400 },
  { month: 'Nov', revenue: 22100 },
  { month: 'Dec', revenue: 31500 },
  { month: 'Jan', revenue: 26800 },
  { month: 'Feb', revenue: 29400 },
  { month: 'Mar', revenue: 34200 }
];

export default function RevenueChart() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Revenue (Last 6 Months)</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={MOCK_DATA} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 12 }} />
          <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
          <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
