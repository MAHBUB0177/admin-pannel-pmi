"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import Card from "@/components/ui/Card";

const COLORS = ["#c41e3a", "#111827", "#64748b", "#94a3b8", "#f59e0b", "#10b981"];

export default function DonutChart({
  data = [],
  title = "Distribution",
  nameKey = "name",
  valueKey = "value",
}) {
  return (
    <Card className="h-full">
      <h3 className="mb-4 text-sm font-semibold text-slate-900">{title}</h3>
      <div className="h-64 w-full">
        {data.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey={valueKey}
                nameKey={nameKey}
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No chart data
          </div>
        )}
      </div>
      {data.length ? (
        <div className="mt-2 flex flex-wrap gap-3">
          {data.map((item, i) => (
            <div key={item[nameKey] || i} className="flex items-center gap-2 text-xs text-slate-600">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: COLORS[i % COLORS.length] }}
              />
              {item[nameKey]} ({item[valueKey]})
            </div>
          ))}
        </div>
      ) : null}
    </Card>
  );
}
