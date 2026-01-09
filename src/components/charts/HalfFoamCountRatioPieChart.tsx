import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface HalfFoamCountRatioPieChartProps {
  data: Array<{
    fullCount: number;
    halfCount: number;
  }>;
}

const COLORS = ['#10b981', '#06b6d4'];
const HalfFoamCountRatioPieChart: React.FC<HalfFoamCountRatioPieChartProps> = ({ data }) => {
  // 计算总个数
  const totalCount = data.reduce((sum, item) => sum + item.fullCount + item.halfCount, 0);
  const fullCount = data.reduce((sum, item) => sum + item.fullCount, 0);
  const halfCount = data.reduce((sum, item) => sum + item.halfCount, 0);

  // 准备饼图数据
  const pieData = [
    {
      name: '整泡数',
      value: fullCount,
      percentage: totalCount > 0 ? Math.round((fullCount / totalCount) * 100) : 0,
      color: COLORS[0]
    },
    {
      name: '半泡数',
      value: halfCount,
      percentage: totalCount > 0 ? Math.round((halfCount / totalCount) * 100) : 0,
      color: COLORS[1]
    }
  ];

  return (
    <div className="w-full h-full flex">
      {/* 饼图部分 */}
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
            labelLine={false}
            label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, value }) => {
              const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
              const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
              const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
              
              return (
                <text 
                  x={x} 
                  y={y} 
                  fill="white" 
                  textAnchor="middle" 
                  dominantBaseline="central"
                  fontSize={14}
                >
                  <tspan x={x} y={y - 8} fontSize={12} fontWeight="bold">{value}</tspan>
                  <tspan x={x} y={y + 8} fontSize={12} fontWeight="bold">{`${(percent * 100).toFixed(0)}%`}</tspan>
                </text>
              );
            }}
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          {/* 中心文字 */}
          <text 
            x="50%" 
            y="50%" 
            fill="white" 
            textAnchor="middle" 
            dominantBaseline="central"
            fontSize={14}
            fontWeight="bold"
          >
            半泡占比
          </text>
          <Tooltip
            formatter={(value, name) => [value, name]}
            contentStyle={{ 
              backgroundColor: '#1d293d', 
              border: '1px solid #334155', 
              borderRadius: '4px',
              fontSize: '12px',
              color: '#ffffff'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      </div>
      
      {/* 图例部分 - 左右布局 */}
      <div className="w-40 h-full flex flex-col justify-center items-start gap-2 p-4 overflow-y-auto">
        {pieData.map((entry, index) => (
          <div key={`legend-${index}`} className="flex items-center gap-2">
            <span 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            ></span>
            <span className="text-xs text-slate-300/70">
              {entry.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HalfFoamCountRatioPieChart;