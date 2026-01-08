import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LabelList } from 'recharts';

const COLORS = {
  primary: '#06b6d4', // Cyan 500
  secondary: '#3b82f6', // Blue 500
  accent: '#8b5cf6', // Violet 500
  success: '#10b981', // Emerald 500
  warning: '#f59e0b', // Amber 500
  danger: '#ef4444', // Red 500
  dark: '#1e293b', // Slate 800
  grid: '#334155', // Slate 700
  text: '#94a3b8' // Slate 400
};

export const InventoryRatioChart: React.FC<{ data: any[] }> = ({ data }) => {
  // 计算总体积和总个数
  const totalVolume = data.reduce((sum, item) => sum + item.totalCubes, 0);
  const totalCount = data.reduce((sum, item) => sum + item.totalCount, 0);
  
  // 计算整泡和半泡的体积与个数
  const fullVolume = data.reduce((sum, item) => sum + item.fullCubes, 0);
  const halfVolume = data.reduce((sum, item) => sum + item.halfCubes, 0);
  const fullCount = data.reduce((sum, item) => sum + item.fullCount, 0);
  const halfCount = data.reduce((sum, item) => sum + item.halfCount, 0);
  
  // 计算比例（处理除以零的情况）
  const fullVolumeRatio = totalVolume > 0 ? Math.round((fullVolume / totalVolume) * 100) : 0;
  const halfVolumeRatio = totalVolume > 0 ? Math.round((halfVolume / totalVolume) * 100) : 0;
  const fullCountRatio = totalCount > 0 ? Math.round((fullCount / totalCount) * 100) : 0;
  const halfCountRatio = totalCount > 0 ? Math.round((halfCount / totalCount) * 100) : 0;
  
  // 外层环 - 体积数据
  const volumeData = [
    { name: '整泡体积', value: fullVolume, color: '#10b981' },
    { name: '半泡体积', value: halfVolume, color: '#f59e0b' }
  ];

  // 内层环 - 个数数据
  const countData = [
    { name: '整泡个数', value: fullCount, color: '#06b6d4' },
    { name: '半泡个数', value: halfCount, color: '#ef4444' }
  ];

  return (
    <div className="w-full h-full relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          {/* 外层环 - 体积数据 */}
          <Pie
            data={volumeData}
            cx="50%"
            cy="50%"
            innerRadius="50%"
            outerRadius="80%"
            paddingAngle={2}
            dataKey="value"
            stroke="#0a1023"
            strokeWidth={1}
          >
            {volumeData.map((entry, index) => (
              <Cell key={`volume-cell-${index}`} fill={entry.color} />
            ))}
            <LabelList
              dataKey="value"
              position="outside"
              offset={10}
              
              fill="#ffffff"
              fontSize={10}
              fontWeight="bold"
            />
          </Pie>
          
          {/* 内层环 - 个数数据 */}
          <Pie
            data={countData}
            cx="50%"
            cy="50%"
            innerRadius="25%"
            outerRadius="45%"
            paddingAngle={2}
            dataKey="value"
            stroke="#0a1023"
            strokeWidth={1}
          >
            {countData.map((entry, index) => (
              <Cell key={`count-cell-${index}`} fill={entry.color} />
            ))}
            <LabelList
              dataKey="value"
              position="inside"
              fill="#ffffff"
              fontSize={10}
              fontWeight="bold"
            />
          </Pie>
          
          {/* Tooltip */}
          <Tooltip
            formatter={(value: number, name: string) => {
              // 确保 name 是字符串类型
              if (typeof name !== 'string') {
                return [`${value}`, '未知数据'];
              }
              
              if (name.includes('体积')) {
                const ratio = name.includes('整泡') ? fullVolumeRatio : halfVolumeRatio;
                return [`${value} m³ (${ratio}%)`, name];
              } else {
                const ratio = name.includes('整泡') ? fullCountRatio : halfCountRatio;
                return [`${value} 个 (${ratio}%)`, name];
              }
            }}
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '4px',
              fontSize: '12px'
            }}
          />
          {/* 中心文字 */}
          <text x="50%" y="50%" textAnchor="middle" fill="#ffffff" fontSize={14} fontWeight="bold">
            库存
          </text>
        </PieChart>
      </ResponsiveContainer>
      
      {/* 图例 - 底部 */}
      <div className="absolute bottom-1 left-0 right-0 flex justify-center gap-3 flex-wrap">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#ef4444]"></span>
          <span className="text-xs text-slate-300">半泡个数</span>
          <span className="text-xs text-slate-400">{halfCount}个 ({halfCountRatio}%)</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#06b6d4]"></span>
          <span className="text-xs text-slate-300">整泡个数</span>
          <span className="text-xs text-slate-400">{fullCount}个 ({fullCountRatio}%)</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#f59e0b]"></span>
          <span className="text-xs text-slate-300">半泡体积</span>
          <span className="text-xs text-slate-400">{halfVolume}m³ ({halfVolumeRatio}%)</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#10b981]"></span>
          <span className="text-xs text-slate-300">整泡体积</span>
          <span className="text-xs text-slate-400">{fullVolume}m³ ({fullVolumeRatio}%)</span>
        </div>
      </div>
    </div>
  );
};