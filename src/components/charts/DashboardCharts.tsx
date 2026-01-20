import React from 'react';
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList,
  PieChart, Pie, Cell, RadialBarChart, RadialBar, PolarAngleAxis
} from 'recharts';
import { ChartDataPoint, PosFoam } from '../../types';

// --- Theme Colors ---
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
const COLOR_LIST = Object.values(COLORS).slice(0, 7); // 取前7个主题色
// --- Custom Tooltip ---
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 border border-slate-700 p-2 rounded shadow-xl text-xs backdrop-blur-md z-50">
        <p className="text-slate-200 font-bold mb-1">{label}</p>
        {payload.map((p: any, index: number) => (
          <p key={index} style={{ color: p.color }} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }}></span>
            {p.name}: <span className="font-mono text-white font-bold">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// --- 1. Position Bound Stacked Bar Chart ---
export const PosBoundChart: React.FC<{ data: Record<string, PosFoam[]> }> = ({ data }) => {
  const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
  // 构建长度为70的列表，若data[key]存在则放入，否则用空value占位
  const chartData = Array.from({ length: 70 }, (_, i) => {
    const key = String(i);
    const foam = parsedData[key] || [];
    return {
      name: key,
      value: foam,
    };
  });
  //前1~32工位，每两个合并为一个，33~68工位，每三个为一个
  let posIndex = 0;
  const posArray: any[][] = [];
  // 0 ~ 15：每 2 个一组
  for (let i = 0; i < 16; i += 1) {
    posArray[posIndex] = [];
    posArray[posIndex].push(...chartData[i*2].value, ...chartData[i*2 + 1].value);
    posIndex++;
  }
  // 16 ~ 27：每 3 个一组
  for (let i = 0; i < 12; i += 1) {
    posArray[posIndex] = [];
    posArray[posIndex].push(
      ...chartData[16+i*3].value,
      ...chartData[16+i*3 + 1].value,
      ...chartData[16+i*3 + 2].value
    );
    posIndex++;
  }
  //posArray index为横轴，posArray对应的数组每个ftname的长度为纵轴
  function buildStackedData(posArray) {
    return posArray.map(function (group, index) {
      var row = {
        station: index // X 轴：工位 index
      };

      group.forEach(function (item) {
        var name = item.ftname;
        row[name] = (row[name] || 0) + 1;
      });

      return row;
    });
  }

  const stackedData = buildStackedData(posArray).map(row => ({
    ...row,
    station: row.station + 1
  }));
   const ftNames = Array.from(
    new Set(
      stackedData.flatMap(row => Object.keys(row).filter(k => k !== "station"))
    )
  );
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={stackedData}
        margin={{ top: 10, right: 10, left: -10, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} opacity={0.3} vertical={false} />
        <XAxis
          dataKey="station"
          stroke={COLORS.text}
          tick={{ fontSize: 10 }}
          tickLine={false}
          axisLine={false}
          interval={0} // 显示所有刻度
          angle={-45} // 旋转刻度标签
          textAnchor="end" // 文本锚点
          height={50} // 增加x轴高度以容纳旋转的标签
        />
        <YAxis
          stroke={COLORS.text}
          tick={{ fontSize: 10 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ fill: 'rgba(255,255,255,0.05)' }}
        />
        {ftNames.map((name, i) => (
          <Bar
            key={name}
            dataKey={name}
            stackId="a"
            fill={COLOR_LIST[i % COLOR_LIST.length]}
          />
        ))}
         
      </BarChart>
    </ResponsiveContainer>
  )
};

// --- 2. Device Status Pie Chart ---
const PIE_COLORS = [COLORS.primary, COLORS.warning, COLORS.danger];

export const DeviceStatusChart: React.FC<{ data: Record<string, PosFoam[]>}> = ({ data = [] }) => {
  // Calculate total for center text
  const total = 70
  const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
   // 构建长度为70的列表，若data[key]存在则放入，否则用空value占位
  const chartData = Array.from({ length: 70 }, (_, i) => {
    const key = String(i);
    const foam = parsedData[key] || [];
    return {
      name: key,
      value: foam,
    };
  });

  //统计chartData每个位置value.length=0 为空仓， =1 为半仓，>1 为满仓
  const emptyCount = chartData.filter(item => item.value.length === 0).length;
  const halfCount = chartData.filter(item => item.value.length === 1).length;
  const fullCount = chartData.filter(item => item.value.length > 1).length;
  // 构建最终数据
  const finalData = [
    { name: '空仓', value: 10 },
    { name: '半仓', value: 40 },
    { name: '满仓', value: 20 },
  ];

  return (
    <div className="flex w-full h-full">
      <div className="flex-1 flex justify-center items-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={finalData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={85}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {finalData&&finalData.length > 0 && finalData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            {/* 中心文字 */}
            <text
              x="50%"
              y="60%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#94a3b8"
              fontSize={12}
            >
              总仓位
            </text>
            <text
              x="50%"
              y="48%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#fff"
              fontSize={18}
              fontWeight="bold"
            >
              {total}
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="w-[120px] flex items-center">
        <ul className="space-y-2 text-xs">
          {finalData && finalData.map((item, i) => (
            <li key={i} className="flex items-center text-slate-300">
              <span
                className="w-2 h-2 rounded-full mr-2"
                style={{ background: PIE_COLORS[i] }}
              />
              {item.name}
              <span className="ml-1 text-slate-500">
                ({item.value})
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>

  );
};

// --- 3. Efficiency Trend Chart ---
export const EfficiencyChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={data.map(d => ({ ...d, name: `${d.name}:00` }))} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} opacity={0.3} vertical={false} />
      <XAxis dataKey="name" stroke={COLORS.text} tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
      <YAxis stroke={COLORS.text} tick={{ fontSize: 10 }} tickLine={false} axisLine={false} domain={[0, 'auto']} />
      <Tooltip content={<CustomTooltip />} />
      <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />
      <Line type="monotone" dataKey="value" name="执行数" stroke={COLORS.success} strokeWidth={3} dot={false} activeDot={{ r: 8 }} />
      <Line type="monotone" dataKey="value1" name="故障数" stroke={COLORS.danger} strokeWidth={2} dot={false} strokeDasharray="5 5" />
    </LineChart>
  </ResponsiveContainer>
);
// Export new foam-related chart components
export { FoamVolumeChart } from './FoamVolumeChart';
export { FoamCountChart } from './FoamCountChart';
export { InventoryCapacityChart } from './InventoryCapacityChart';

// --- 4. Two Car Comparison Bar Chart ---
export const VehicleComparisonChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data.slice(-7)} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
      <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} opacity={0.2} vertical={false} />
      <XAxis dataKey="name" stroke={COLORS.text} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
      <YAxis stroke={COLORS.text} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
      <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
      <Legend verticalAlign="top" iconType="rect" wrapperStyle={{ fontSize: '11px' }} />
      <Bar dataKey="value" name="1号车" fill={COLORS.primary} radius={[4, 4, 0, 0]} maxBarSize={30} />
      <Bar dataKey="value1" name="2号车" fill={COLORS.secondary} radius={[4, 4, 0, 0]} maxBarSize={30} />
    </BarChart>
  </ResponsiveContainer>
);

// --- 5. Storage / Inventory Radial Chart ---
export const InventoryRadialChart: React.FC<{ data: Record<string, PosFoam[]> }> = ({ data }) => {
   const total =140;
   let used = 0;
   let percentage = 0;

  const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
  Object.keys(parsedData).forEach(key => {
    used += parsedData[key].length;
  });
  console.log("used", used);
  percentage = total > 0 ? Math.round((used / total) * 100) : 0;
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <ResponsiveContainer width="100%" height="75%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="70%"
          outerRadius="100%"
          barSize={15}
          data={[{ name: 'Capacity', value: percentage, fill: COLORS.warning }]}
          startAngle={180}
          endAngle={0}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar background={{ fill: COLORS.grid }} dataKey="value" cornerRadius={10} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center mt-2">
        <div className="text-3xl font-bold text-white font-mono">{percentage}%</div>
        <div className="text-[10px] text-slate-400">库位占用率</div>
      </div>
      <div className="flex justify-between w-full px-4 mt-[-15px] text-sm">
        <div className="text-center">
          <div className="text-amber-400 font-bold font-mono">{used}</div>
          <div className="text-slate-500 text-[10px]">当前库存</div>
        </div>
        <div className="text-center">
          <div className="text-slate-300 font-bold font-mono">{total}</div>
          <div className="text-slate-500 text-[10px]">总库位</div>
        </div>
      </div>
    </div>
  )
};

// --- 6. AGV Historical Task Trend Line Chart ---
export const CarTaskTrendChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={data} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} opacity={0.3} vertical={false} />
      <XAxis
        dataKey="time"
        stroke={COLORS.text}
        tick={{ fontSize: 10 }}
        tickLine={false}
        axisLine={false}
      />
      <YAxis
        stroke={COLORS.text}
        tick={{ fontSize: 10 }}
        tickLine={false}
        axisLine={false}
      />
      <Tooltip
        content={<CustomTooltip />}
        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
      />
      <Line
        type="monotone"
        dataKey="value"
        name="AGV完成任务数"
        stroke={COLORS.primary}
        strokeWidth={3}
        dot={{ r: 4, fill: COLORS.primary, strokeWidth: 2, stroke: '#0f172a' }}
        activeDot={{ r: 6, fill: '#ffffff', stroke: COLORS.primary, strokeWidth: 2 }}
      />
    </LineChart>
  </ResponsiveContainer>
);



// --- 7. 库存绵种 (柱状图) ---
export const InventoryFoamChart: React.FC<{ data: any[] }> = ({ data }) => {
  // 确保 data 是一个数组，并且过滤掉 completeVolume 和 halfVolume 都为0的数据项
  const chartData = Array.isArray(data) ? data.filter(item => item.completeVolume > 0) : [];
  console.log("chartData",chartData)
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
          <p className="text-cyan-400 font-medium">{`${label}`}</p>
          <p className="text-white">{`整泡立方: ${(data.completeVolume / 1e9).toFixed(2)} m³`}</p>
          <p className="text-white">{`半泡立方: ${(data.halfVolume / 1e9).toFixed(2)} m³`}</p>
          <p className="text-white font-bold">{`总立方: ${((data.completeVolume + data.halfVolume) / 1e9).toFixed(2)} m³`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 45 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} opacity={0.3} vertical={false} />
          <XAxis 
            dataKey="type" 
            stroke={COLORS.text}
            fontSize={10}
            tickLine={false}
            axisLine={false}
            tick={{ fill: COLORS.text, angle: -45, textAnchor: 'end' }}
            interval={0}
          />
         
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
          {/* 先绘制半泡，后绘制整泡，这样整泡会显示在半泡上面 */}
          <Bar 
            dataKey="halfVolume" 
            name="半泡立方" 
            fill={COLORS.warning} 
            radius={[4, 4, 0, 0]} 
            maxBarSize={40}
            stackId="inventory"
            valueAccessor={(value) => value / 1e9}
          >
            <LabelList 
              position="center" 
              content={(props: any) => {
                const { x, y, width, height, value, payload, index } = props;
                // 尝试从 props 或 chartData 中获取完整的数据项
                const dataItem = payload || (chartData[index] || {});
                const volume = (value/1e9).toFixed(2);
                const count = dataItem.halfCount || 0;
                return (
                  <g>
                    {value > 0 && (
                      <text
                        x={x + width / 2}
                        y={y + height / 2 - 10}
                        fill="white"
                        fontSize={11}
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {volume} m³
                      </text>
                    )}
                    {count > 0 && (
                      <text
                        x={x + width / 2}
                        y={y + height / 2 + 10}
                        fill="white"
                        fontSize={10}
                        fontWeight="normal"
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {count}个
                      </text>
                    )}
                  </g>
                );
              }}
            />
          </Bar>
          <Bar
            dataKey="completeVolume" 
            name="整泡立方" 
            fill={COLORS.success} 
            radius={[4, 4, 0, 0]} 
            maxBarSize={40}
            stackId="inventory"
            valueAccessor={(value) => value / 1e9}
          >
            <LabelList 
              position="center" 
              content={(props: any) => {
                const { x, y, width, height, value, payload, index } = props;
                // 尝试从 props 或 chartData 中获取完整的数据项
                const dataItem = payload || (chartData[index] || {});
                const volume = (value/1e9).toFixed(2);
                const count = dataItem.completeCount || 0;
                return (
                  <g>
                    {value > 0 && (
                      <text
                        x={x + width / 2}
                        y={y + height / 2 - 10}
                        fill="white"
                        fontSize={11}
                        fontWeight="bold"
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {volume} m³
                      </text>
                    )}
                    {count > 0 && (
                      <text
                        x={x + width / 2}
                        y={y + height / 2 + 10}
                        fill="white"
                        fontSize={10}
                        fontWeight="normal"
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {count}个
                      </text>
                    )}
                  </g>
                );
              }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};