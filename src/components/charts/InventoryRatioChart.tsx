import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LabelList } from 'recharts';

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
    <div className="w-full h-full flex">
      {/* 饼图部分 */}
      <div className="flex-1">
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
              backgroundColor: '#1d293d',
              border: '1px solid #334155',
              borderRadius: '4px',
              fontSize: '12px',
              color: '#ffffff'
            }}
          />
          {/* 中心文字 */}
          <text x="50%" y="50%" textAnchor="middle" fill="#ffffff" fontSize={14} fontWeight="bold">
            库存
          </text>
        </PieChart>
      </ResponsiveContainer>
      </div>
      
      {/* 图例部分 - 左右布局 */}
      <div className="w-40 h-full flex flex-col justify-center items-start gap-2 p-4 overflow-y-auto">
        {[...countData, ...volumeData].map((entry, index) => (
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