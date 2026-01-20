import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface FoamCountData {
  foamType: string;
  totalCount: number;
  halfCount: number;
  ratio: number;
}

interface FoamCountChartProps {
  data: FoamCountData[];
}

export const FoamCountChart: React.FC<FoamCountChartProps> = ({ data }) => {
  // 确保 data 是一个数组，并且过滤掉：
  // 1. totalCount 和 halfCount 都为0的数据项
  // 2. 海绵类型字符串为空的数据项
  // 3. 海绵类型字符串值为 "CN" 的数据项
  const chartData = Array.isArray(data) ? data.filter(item => 
    (item.totalCount > 0 || item.halfCount > 0) && 
    item.foamType !== '' && 
    item.foamType !== 'CN'
  ) : [];
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-cyan-400 font-medium">{`${label}`}</p>
          <p className="text-white">
            {`总个数: ${data.totalCount}`}
          </p>
          <p className="text-slate-300">
            {`半泡个数: ${data.halfCount}`}
          </p>
          <p className="text-emerald-400">
            {`比例: ${(data.ratio * 100).toFixed(1)}%`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>

          <XAxis 
            dataKey="foamType" 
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
            dataKey="totalCount" 
            name="总个数"
            fill="#10b981" 
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
          <Bar 
            dataKey="halfCount" 
            name="半泡个数"
            fill="#059669" 
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};