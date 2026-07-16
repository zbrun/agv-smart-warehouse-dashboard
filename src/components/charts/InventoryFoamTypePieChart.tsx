import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LabelList } from 'recharts';

// --- Theme Colors ---
const COLORS = [
  '#06b6d4', // Cyan 500
  '#3b82f6', // Blue 500
  '#8b5cf6', // Violet 500
  '#10b981', // Emerald 500
  '#f59e0b', // Amber 500
  '#ef4444', // Red 500
  '#14b8a6', // Teal 500
  '#84cc16', // Lime 500
  '#fbbf24', // Yellow 500
  '#f97316', // Orange 500
  '#ec4899', // Pink 500
  '#6366f1', // Indigo 500
  '#a855f7', // Purple 500
  '#0ea5e9', // Sky 500
  '#10b981', // Emerald 500
  '#22c55e', // Green 500
  '#65a30d', // Lime 600
  '#eab308', // Yellow 600
  '#f59e0b', // Amber 500
  '#ef4444', // Red 500
  '#dc2626', // Red 600
  '#db2777', // Pink 600
  '#be185d', // Pink 700
  '#831843', // Pink 800
  '#500724', // Pink 900
  '#7c2d12', // Orange 700
  '#92400e', // Orange 800
  '#451a03', // Orange 900
  '#4d7c0f', // Lime 700
  '#3f6212', // Lime 800
  '#166534', // Green 700
  '#15803d', // Green 600
  '#059669', // Emerald 600
  '#047857', // Emerald 700
  '#065f46', // Emerald 800
  '#064e3b', // Emerald 900
  '#0891b2', // Cyan 600
  '#0e7490', // Cyan 700
  '#155e75', // Cyan 800
  '#164e63', // Cyan 900
  '#1d4ed8', // Blue 600
  '#1e40af', // Blue 700
  '#1e3a8a', // Blue 800
  '#1e293b', // Blue 900
  '#4f46e5', // Indigo 600
  '#4338ca', // Indigo 700
  '#3730a3', // Indigo 800
  '#312e81', // Indigo 900
  '#7c3aed', // Violet 600
  '#6d28d9', // Violet 700
  '#5b21b6', // Violet 800
  '#4c1d95', // Violet 900
  '#a855f7', // Purple 500
  '#9333ea', // Purple 600
  '#7e22ce', // Purple 700
  '#6b21a8', // Purple 800
  '#581c87', // Purple 900
  '#d946ef', // Fuchsia 500
  '#c026d3', // Fuchsia 600
  '#a21caf', // Fuchsia 700
  '#86198f', // Fuchsia 800
  '#701a75', // Fuchsia 900
  '#ec4899', // Pink 500
  '#db2777', // Pink 600
  '#be185d', // Pink 700
  '#9d174d', // Pink 800
  '#831843' // Pink 900
];

// --- 绵种占比饼图组件 ---
export const InventoryFoamTypePieChart: React.FC<{ data: any[] }> = ({ data }) => {
  // 判断数据来源：有 totalVolume 字段为 consume 数据，否则为 current 数据用 completeVolume
  const hasTotalVolume = data.length > 0 && data.some(item => item.totalVolume !== undefined);

  // 计算总体积
  const totalVolume = data.reduce((sum, item) => {
    const vol = hasTotalVolume ? (item.totalVolume ?? 0) : (item.completeVolume ?? 0);
    return sum + vol / 1e9;
  }, 0);

  // 准备饼图数据
  const pieData = data
    .map((item, index) => {
      const volume = (hasTotalVolume ? (item.totalVolume ?? 0) : (item.completeVolume ?? 0)) / 1e9;
      const percentage = totalVolume > 0 ? Math.round((volume / totalVolume) * 100) : 0;
      return {
        name: item.type,
        value: volume,
        percentage,
        count: item.completeCount ?? 0,
        color: COLORS[index % COLORS.length]
      };
    })
    .filter(item => item.value > 0 && item.name !== '' && item.name !== 'CN');

  // 自定义饼图标签
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name, value }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 1.1;
    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
    
    return (
      <g>
        <text
          x={x}
          y={y}
          fill="rgba(255, 255, 255, 0.7)"
          textAnchor={x > cx ? 'start' : 'end'}
          dominantBaseline="central"
          fontSize={10}
          fontWeight="bold"
        >
          {name}
        </text>
        <text
          x={x}
          y={y + 15}
          fill="#93a2b7"
          textAnchor={x > cx ? 'start' : 'end'}
          dominantBaseline="central"
          fontSize={9}
        >
        </text>
      </g>
    );
  };

  return (
    <div className="w-full h-full flex items-center">
      {/* 饼图部分 */}
      <div className="flex-1 h-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 10, right: 10, left: 10, bottom: 10}}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={0}
              padding={10}
              dataKey="value"
              labelLine={false}
              label={renderCustomizedLabel}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
              <LabelList
                dataKey="percentage"
                position="inside"
                formatter={(value) => `${value}%`}
                fill="white"
                fontSize={12}
                fontWeight="bold"
              />
            </Pie>
            <Tooltip
              formatter={(value, name, props) => {
                const payload = props.payload;
                return [
                  `${value} m³ (${payload.percentage}%)`,
                  `${payload.name} (${payload.count}个)`
                ];
              }}
              contentStyle={{
                backgroundColor: '#1d293d',
                border: '1px solid #334155',
                borderRadius: '4px',
                fontSize: '12px',
                color: '#ffffff'
              }}
            />
            {/* 中心文字 */}
            <text x="50%" y="50%" textAnchor="middle" fill="rgba(255, 255, 255, 0.7)" fontSize={14} fontWeight="bold">
              绵种占比
            </text>
            <text x="50%" y="65%" textAnchor="middle" fill="rgba(147, 162, 183, 0.7)" fontSize={10}>
              体积总计: {totalVolume.toFixed(2)} m³
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      {/* 图例部分 */}
      <div className="w-40 h-full flex flex-col justify-center items-start gap-2 p-4 overflow-y-auto">
        {pieData.map((entry, index) => (
          <div key={`legend-${index}`} className="flex items-center gap-2">
            <span 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            ></span>
            <span className="text-xs text-slate-300/70 truncate">
              {entry.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InventoryFoamTypePieChart;