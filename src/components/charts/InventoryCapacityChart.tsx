import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface InventoryCapacityData {
  category: string;
  totalCapacity: number;
  usedCapacity: number;
  availableCapacity: number;
}

interface InventoryCapacityChartProps {
  data: InventoryCapacityData[];
}

export const InventoryCapacityChart: React.FC<InventoryCapacityChartProps> = ({ data }) => {
  // 确保 data 是一个数组，并且过滤掉所有容量都为0的数据项
  const chartData = Array.isArray(data) ? data.filter(item => item.totalCapacity > 0 || item.usedCapacity > 0 || item.availableCapacity > 0) : [];
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const totalCapacity = data.totalCapacity;
      const usedCapacity = data.usedCapacity;
      const availableCapacity = data.availableCapacity;
      const usageRate = (usedCapacity / totalCapacity * 100).toFixed(1);
      
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-cyan-400 font-medium">{`${label}`}</p>
          <p className="text-white">{`总容量: ${totalCapacity}`}</p>
          <p className="text-emerald-400">{`已用容量: ${usedCapacity}`}</p>
          <p className="text-slate-300">{`可用容量: ${availableCapacity}`}</p>
          <p className="text-yellow-400">{`使用率: ${usageRate}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="category" 
            stroke="#94a3b8"
            fontSize={12}
            tick={{ fill: '#94a3b8' }}
          />
          <YAxis 
            stroke="#94a3b8"
            fontSize={12}
            tick={{ fill: '#94a3b8' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="totalCapacity" 
            name="总容量"
            fill="#6b7280" 
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
          <Bar 
            dataKey="usedCapacity" 
            name="已用容量"
            fill="#06b6d4" 
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
          <Bar 
            dataKey="availableCapacity" 
            name="可用容量"
            fill="#10b981" 
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};