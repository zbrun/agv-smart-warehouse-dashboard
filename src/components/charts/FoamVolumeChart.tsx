import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, LabelList,CartesianGrid, Cell } from 'recharts';

interface FoamVolumeData {
  foamType: string;
  totalVolume: number;
  fullVolume: number;
  halfVolume: number;
}

interface FoamVolumeChartProps {
  data: FoamVolumeData[];
  type: 'day' | 'month';
}

export const FoamVolumeChart: React.FC<FoamVolumeChartProps> = ({ data, type }) => {
  // 根据type属性定义颜色
  const barColor = type === 'day' ? '#06b6d4' : '#10b981';

  // 计算总体积、半泡体积和整泡体积的总和
  const totalVolumeSum = data.reduce((sum, item) => sum + item.totalVolume, 0);
  const fullVolumeSum = data.reduce((sum, item) => sum + item.fullVolume, 0);
  const halfVolumeSum = data.reduce((sum, item) => sum + item.halfVolume, 0);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-cyan-400 font-medium">{`${label}`}</p>
          <p className="text-white">
            {`总体积: ${data.totalVolume} m³`}
          </p>
          <p className="text-white">
            {`整泡体积: ${data.fullVolume} m³`}
          </p>
          <p className="text-white">
            {`半泡体积: ${data.halfVolume} m³`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full relative bg-[#0a1023]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 45}}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} vertical={false} />
          <XAxis 
            dataKey="foamType" 
            stroke="#94a3b8"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            tick={{ fill: '#94a3b8', angle: -45, textAnchor: 'end' }}
            interval={0}
          />
         
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
          <Bar 
            dataKey="totalVolume" 
            name="总立方"
            fill={barColor} 
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          >
            <LabelList 
              dataKey="totalVolume" 
              position="top" 
              fill="#94a3b8" 
              fontSize={12} 
              fontWeight="bold"
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};