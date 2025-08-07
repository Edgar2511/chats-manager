import { useUnit } from "effector-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

import type { TimeFilter } from "../../types";
import { $currentStats, $timeFilter, setTimeFilter } from "../../model";
import { Card, CardHeader, CardTitle } from "../ui/card";
import { CustomTabs } from ".";

const timeFilters: { value: TimeFilter; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "all_time", label: "All time" },
];

export function Stats() {
  const [timeFilter, stats, onTimeFilterChange] = useUnit([
    $timeFilter,
    $currentStats,
    setTimeFilter,
  ]);

  const chartData = [
    { name: "Open", value: stats.open, color: "#FFB077" },
    { name: "Closed", value: stats.closed, color: "#E5FF8F" },
  ];

  const tabs = timeFilters.map(({ label, value }, index) => ({
    id: index,
    title: label,
    value,
  }));

  const activeTabId = tabs.findIndex(tab => tab.value === timeFilter);

  const onTabChange = (id: number) => {
    const foundTab = tabs.find((tab) => tab.id === id);
    if (foundTab) {
      onTimeFilterChange(foundTab.value);
    }
  };

  return (
    <Card className="flex flex-col items-start max-w-[530px] p-8 gap-8 border-[#919191]">
      <CardTitle className="font-medium text-[20px] leading-[23.8px] tracking-[0%] font-roboto-condensed">
        Statistics
      </CardTitle>

      <CardHeader>
        <CustomTabs
          tabs={tabs}
          activeId={activeTabId}
          onChange={onTabChange}
        />
      </CardHeader>

      <div className="flex flex-row justify-between w-full gap-8">
        <ResponsiveContainer width="40%" minWidth={"40%"} height={160}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={0}
              dataKey="value"
              stroke="#919191"
              strokeWidth={1}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-col gap-6 border-r border-dashed border-[#919191] pr-8">
          <span className="text-[#3C3C3C]">Total tickets</span>
          <span className="font-bold">{stats.total}</span>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-4">
              <div className="flex flex-row gap-4 items-center">
                <div className="w-[12px] h-[12px] rounded-[4px] border border-[#919191] bg-[#FFB077]" />
                <span>Open</span>
                <span className="font-bold">{stats.open}</span>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-row gap-4 items-center">
                <div className="w-[12px] h-[12px] rounded-[4px] border border-[#919191] bg-[#E5FF8F]" />
                <span>Closed</span>
                <span className="font-bold">{stats.closed}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <span className="text-[#3C3C3C]">Refund rate</span>
          <span className="font-bold">{stats.refundRate}%</span>
        </div>
      </div>
    </Card>
  );
}
