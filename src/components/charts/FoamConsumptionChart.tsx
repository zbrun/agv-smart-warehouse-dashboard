import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface FoamConsumptionData {
  foamType: string;
  consumedVolume: number;
  date: string;
}

interface FoamConsumptionChartProps {
  data: FoamConsumptionData[];
}

export const FoamConsumptionChart: React.FC<FoamConsumptionChartProps> = ({ data }) => {
  // 将数据重新组织为折线图格式：每个日期一行，每种海绵类型一列
  const chartData = React.useMemo(() => {
    const foamTypes = [...new Set(data.map(item => item.foamType))];
    const dates = [...new Set(data.map(item => item.date))];
    
    return dates.map(date => {
      const dataPoint: any = { date };
      
      foamTypes.forEach(foamType => {
        const foamData = data.find(item => item.date === date && item.foamType === foamType);
        dataPoint[foamType] = foamData ? foamData.consumedVolume : 0;
      });
      
      return dataPoint;
    });
  }, [data]);

  const foamTypes = [...new Set(data.map(item => item.foamType))];
  const colors = ['#06b6d4', '#8b5cf6', '#10b981', '#f59e0b'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-cyan-400 font-medium">{`日期: ${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-white">
              {`${entry.dataKey}: ${entry.value} m³`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis 
            dataKey="date" 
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
          {foamTypes.map((foamType, index) => (
            <Line
              key={foamType}
              type="monotone"
              dataKey={foamType}
              name={foamType}
              stroke={colors[index % colors.length]}
              strokeWidth={3}
              dot={{ r: 4, fill: colors[index % colors.length], strokeWidth: 2, stroke: '#0f172a' }}
              activeDot={{ r: 6, fill: '#ffffff', stroke: colors[index % colors.length], strokeWidth: 2 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};