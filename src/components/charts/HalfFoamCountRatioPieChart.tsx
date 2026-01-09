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
    <div className="w-full h-full relative">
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
            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '4px' }}
          />
        </PieChart>
      </ResponsiveContainer>
      
      {/* 自定义图例 - 底部 */}
      <div className="absolute bottom-1 left-0 right-0 flex justify-center gap-3">
        <div className="flex items-center gap-1">
          <span className={`w-2 h-2 rounded-full`} style={{ backgroundColor: COLORS[0] }}></span>
          <span className="text-xs text-slate-300">整泡数</span>
        </div>
        <div className="flex items-center gap-1">
          <span className={`w-2 h-2 rounded-full`} style={{ backgroundColor: COLORS[1] }}></span>
          <span className="text-xs text-slate-300">半泡数</span>
        </div>
      </div>
    </div>
  );
};

export default HalfFoamCountRatioPieChart;