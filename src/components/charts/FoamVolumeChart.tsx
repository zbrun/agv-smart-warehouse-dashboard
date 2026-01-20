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

  // 确保 data 是一个数组，并且过滤掉：
  // 1. totalVolume 为0的数据项
  // 2. 海绵类型字符串为空的数据项
  // 3. 海绵类型字符串值为 "CN" 的数据项
  const chartData = Array.isArray(data) ? data.filter(item => 
    item.totalVolume > 0 && 
    item.foamType !== '' && 
    item.foamType !== 'CN'
  ) : [];
  
  // 计算总体积、半泡体积和整泡体积的总和
  console.log("data",chartData);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-cyan-400 font-medium">{`${label}`}</p>
          <p className="text-white">
            {`总体积: ${((data.completeVolume + data.halfVolume) / 1e9).toFixed(2)} m³`}
          </p>
          <p className="text-white">
            {`整泡体积: ${(data.completeVolume / 1e9).toFixed(2)} m³`}
          </p>
          <p className="text-white">
            {`半泡体积: ${(data.halfVolume / 1e9).toFixed(2)} m³`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full relative bg-[#0a1023]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 45}}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} vertical={false} />
          <XAxis 
            dataKey="type" 
            stroke="#94a3b8"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            tick={{ fill: '#94a3b8', angle: -45, textAnchor: 'end' }}
            interval={0}
          />
         
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
          <Bar 
            dataKey="completeVolume" 
            name="总立方"
            fill={barColor} 
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
            valueAccessor={(value) => value / 1e9}
          >
            <LabelList 
              dataKey="completeVolume" 
              position="top" 
              fill="#94a3b8" 
              fontSize={12} 
              fontWeight="bold"
              formatter={(value: number) => `${(value / 1e9).toFixed(2)}`}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};