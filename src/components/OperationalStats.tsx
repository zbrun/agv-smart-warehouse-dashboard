import React from 'react';
import { BatteryCharging, Clock, AlertTriangle, Wifi } from 'lucide-react';

interface StatItemProps {
  label: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  color: string;
}

const StatItem: React.FC<StatItemProps> = ({ label, value, unit, icon, color }) => (
  <div className="flex items-center p-3 bg-slate-800/40 rounded border border-slate-700/50 backdrop-blur-sm">
    <div className={`p-2 rounded-full mr-3 bg-opacity-10 ${color.replace('text-', 'bg-')}`}>
      {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: `w-5 h-5 ${color}` })}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-slate-400 text-[10px] uppercase tracking-wide truncate">{label}</p>
      <div className="flex items-baseline">
        <span className="text-xl font-bold text-white mr-1 font-mono">{value}</span>
        <span className="text-[10px] text-slate-500">{unit}</span>
      </div>
    </div>
  </div>
);

interface OperationalStatsProps {
  totalChargingSeconds: number;
  totalRunningSeconds: number;
  avgFaultDurationSeconds: number;
  totalOnlineSeconds: number;
}

// Helper function to convert seconds to hours
const secondsToHours = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  return hours.toLocaleString();
};

// Helper function to convert seconds to minutes
const secondsToMinutes = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  return minutes.toLocaleString();
};

// Helper function to convert seconds to days
const secondsToDays = (seconds: number): string => {
  const days = Math.floor(seconds / (3600 * 24));
  return days.toLocaleString();
};

export const OperationalStats: React.FC<OperationalStatsProps> = ({ 
  totalChargingSeconds, 
  totalRunningSeconds, 
  avgFaultDurationSeconds, 
  totalOnlineSeconds 
}) => {
  return (
    <div className="grid grid-cols-2 gap-3 h-full content-center">
      <StatItem 
        label="累计充电时长" 
        value={secondsToHours(totalChargingSeconds)} 
        unit="h" 
        icon={<BatteryCharging />} 
        color="text-emerald-400" 
      />
      <StatItem 
        label="累计运行时长" 
        value={secondsToHours(totalRunningSeconds)} 
        unit="h" 
        icon={<Clock />} 
        color="text-blue-400" 
      />
      <StatItem 
        label="故障平均时长" 
        value={secondsToMinutes(avgFaultDurationSeconds)} 
        unit="min" 
        icon={<AlertTriangle />} 
        color="text-red-400" 
      />
      <StatItem 
        label="在线累计时长" 
        value={secondsToDays(totalOnlineSeconds)} 
        unit="d" 
        icon={<Wifi />} 
        color="text-cyan-400" 
      />
    </div>
  );
};