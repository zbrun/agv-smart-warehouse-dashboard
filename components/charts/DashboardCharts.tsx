import React from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, RadialBarChart, RadialBar, PolarAngleAxis
} from 'recharts';
import { ChartDataPoint } from '../../types';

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

// --- 1. Inbound/Outbound Line Chart ---
export const InOutBoundChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
      <defs>
        <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3}/>
          <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
        </linearGradient>
        <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor={COLORS.accent} stopOpacity={0.3}/>
          <stop offset="95%" stopColor={COLORS.accent} stopOpacity={0}/>
        </linearGradient>
      </defs>
      <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} opacity={0.3} vertical={false} />
      <XAxis dataKey="name" stroke={COLORS.text} tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
      <YAxis stroke={COLORS.text} tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
      <Tooltip content={<CustomTooltip />} />
      <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
      <Area type="monotone" dataKey="value" name="入库数量" stroke={COLORS.primary} strokeWidth={2} fillOpacity={1} fill="url(#colorIn)" activeDot={{ r: 6 }} />
      <Area type="monotone" dataKey="value2" name="出库数量" stroke={COLORS.accent} strokeWidth={2} fillOpacity={1} fill="url(#colorOut)" activeDot={{ r: 6 }} />
    </AreaChart>
  </ResponsiveContainer>
);

// --- 2. Device Status Pie Chart ---
const PIE_COLORS = [COLORS.success, COLORS.secondary, COLORS.warning, COLORS.danger, COLORS.text];

export const DeviceStatusChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => {
    // Calculate total for center text
    const total = data.reduce((acc, cur) => acc + cur.value, 0);

    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={75}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            layout="vertical" 
            verticalAlign="middle" 
            align="right"
            iconType="circle"
            wrapperStyle={{ fontSize: '11px' }}
            formatter={(value, entry: any) => <span className="text-slate-300 ml-1">{value} <span className="text-slate-500">({entry.payload.value})</span></span>}
          />
          <text x="50%" y="45%" textAnchor="middle" dominantBaseline="middle" className="fill-slate-400 text-[10px] font-bold">
            AGV总数
          </text>
          <text x="50%" y="55%" textAnchor="middle" dominantBaseline="middle" className="fill-white text-xl font-bold font-mono">
            {total}
          </text>
        </PieChart>
      </ResponsiveContainer>
    );
};

// --- 3. Efficiency Trend Chart ---
export const EfficiencyChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={data} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} opacity={0.3} vertical={false} />
      <XAxis dataKey="name" stroke={COLORS.text} tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
      <YAxis stroke={COLORS.text} tick={{ fontSize: 10 }} tickLine={false} axisLine={false} domain={[0, 100]} />
      <Tooltip content={<CustomTooltip />} />
      <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />
      <Line type="monotone" dataKey="value" name="执行效率 %" stroke={COLORS.success} strokeWidth={3} dot={false} activeDot={{ r: 8 }} />
      <Line type="monotone" dataKey="value2" name="故障率 %" stroke={COLORS.danger} strokeWidth={2} dot={false} strokeDasharray="5 5" />
    </LineChart>
  </ResponsiveContainer>
);

// --- 4. Two Car Comparison Bar Chart ---
export const VehicleComparisonChart: React.FC<{ data: ChartDataPoint[] }> = ({ data }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} margin={{ top: 20, right: 10, left: -20, bottom: 5 }}>
      <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} opacity={0.2} vertical={false} />
      <XAxis dataKey="name" stroke={COLORS.text} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
      <YAxis stroke={COLORS.text} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
      <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
      <Legend verticalAlign="top" iconType="rect" wrapperStyle={{ fontSize: '11px' }} />
      <Bar dataKey="value" name="1号车" fill={COLORS.primary} radius={[4, 4, 0, 0]} maxBarSize={30} />
      <Bar dataKey="value2" name="2号车" fill={COLORS.secondary} radius={[4, 4, 0, 0]} maxBarSize={30} />
    </BarChart>
  </ResponsiveContainer>
);

// --- 5. Storage / Inventory Radial Chart ---
export const InventoryRadialChart: React.FC<{ used: number, total: number }> = ({ used, total }) => {
  const percentage = Math.round((used / total) * 100);
  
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
}