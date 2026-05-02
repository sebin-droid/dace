"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { vendorGrowth } from "@/lib/sample-data";

export function AnalyticsChart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <AreaChart data={vendorGrowth} margin={{ left: -20, right: 12, top: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="vendors" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#0f9f8f" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#0f9f8f" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.35)" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Area type="monotone" dataKey="vendors" stroke="#0f9f8f" fill="url(#vendors)" strokeWidth={2} />
          <Area type="monotone" dataKey="licenses" stroke="#d97706" fill="transparent" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
