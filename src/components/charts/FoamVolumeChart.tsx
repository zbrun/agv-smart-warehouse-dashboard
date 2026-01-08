import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';

interface FoamVolumeData {
  foamType: string;
  totalVolume: number;
}

interface FoamVolumeChartProps {
  data: FoamVolumeData[];
}

export const FoamVolumeChart: React.FC<FoamVolumeChartProps> = ({ data }) => {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-cyan-400 font-medium">{`${label}`}</p>
          <p className="text-white">
            {`总体积: ${data.totalVolume} m³`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 45}}>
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
            fill="#06b6d4" 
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