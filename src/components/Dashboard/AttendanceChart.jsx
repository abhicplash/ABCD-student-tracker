"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import "./AttendanceChart.css";

export default function AttendanceChart({ data }) {
  return (
    <div className="attendance-chart">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: -15,
            bottom: 0,
          }}
          barSize={28}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e2e8f0"
          />

          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{
              fontSize: 12,
              fill: "#64748b",
            }}
          />

          <YAxis
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            tickFormatter={(value) => `${value}%`}
            axisLine={false}
            tickLine={false}
            tick={{
              fontSize: 12,
              fill: "#64748b",
            }}
          />

          <Tooltip
            formatter={(value) => `${value}%`}
            cursor={{ fill: "#f8fafc" }}
            contentStyle={{
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              fontSize: "12px",
            }}
          />

          <Legend
            iconType="circle"
            iconSize={9}
            wrapperStyle={{
              fontSize: "12px",
              paddingTop: "15px",
            }}
          />

          <Bar
            dataKey="present"
            name="Present"
            stackId="attendance"
            fill="#2563eb"
            radius={[0, 0, 4, 4]}
          />

          <Bar
            dataKey="absent"
            name="Absent"
            stackId="attendance"
            fill="#e2e8f0"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}