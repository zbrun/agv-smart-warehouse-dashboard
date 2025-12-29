
import React from 'react';

export const CAPACITY_DATA = [
  { category: '高密度A类', current: 780, max: 1200, color: '#06b6d4' },
  { category: '中密度B类', current: 450, max: 1200, color: '#3b82f6' },
  { category: '低密度C类', current: 920, max: 1200, color: '#0ea5e9' },
  // Fixed error: Removed incorrect object literal that did not match the CapacityData interface
  { category: '特殊用途D类', current: 310, max: 1200, color: '#22d3ee' },
];
const CapacityProgress: React.FC = () => {
  const totalCurrent = CAPACITY_DATA.reduce((sum, item) => sum + item.current, 0);
  const totalMax = CAPACITY_DATA.reduce((sum, item) => sum + item.max, 0);
  const totalPercentage = Math.round((totalCurrent / totalMax) * 100);
  const available = totalMax - totalCurrent;

  return (
    <div className="w-full h-full flex flex-col justify-center px-4">
      <div className="flex justify-between items-end mb-2">
        <div className="flex items-baseline gap-4">
          <div className="flex flex-col">
            <span className="text-sky-500/70 text-[10px] uppercase font-bold tracking-widest">总体库容占用率</span>
            <span className="text-3xl font-bold font-mono-data text-sky-400 leading-none">
              {totalPercentage}<span className="text-lg opacity-60 ml-0.5">%</span>
            </span>
          </div>
          <div className="h-8 w-px bg-sky-900/50 mx-4" />
          <div className="flex flex-col">
            <span className="text-sky-500/70 text-[10px] uppercase font-bold tracking-widest">库位详细状态</span>
            <div className="flex gap-6 mt-1">
              <span className="text-xs font-mono-data text-sky-200">
                <span className="text-sky-500 mr-1.5">已用:</span> {totalCurrent.toLocaleString()}
              </span>
              <span className="text-xs font-mono-data text-emerald-400">
                <span className="text-sky-500 mr-1.5">剩余:</span> {available.toLocaleString()}
              </span>
              <span className="text-xs font-mono-data text-sky-400">
                <span className="text-sky-500 mr-1.5">总量:</span> {totalMax.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
        
        <div className="hidden lg:flex gap-6 items-center">
          {CAPACITY_DATA.map(item => (
            <div key={item.category} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-[10px] text-sky-200/60 uppercase">{item.category}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative h-4 bg-sky-950/30 rounded-full border border-sky-800/30 p-0.5 shadow-inner">
        {/* The Actual Progress Bar */}
        <div 
          className="h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
          style={{ 
            width: `${totalPercentage}%`,
            background: `linear-gradient(90deg, #0369a1 0%, #0ea5e9 50%, #22d3ee 100%)`,
            boxShadow: `0 0 20px rgba(14, 165, 233, 0.4)`
          }}
        >
          {/* Animated Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 animate-[pulse_4s_infinite]" />
          
          {/* Segment Lines */}
          <div className="absolute inset-0 flex justify-evenly opacity-20">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="w-px h-full bg-black/40" />
            ))}
          </div>
        </div>
        
        {/* Glow point at the end of progress */}
        <div 
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-cyan-400 blur-md animate-pulse pointer-events-none"
          style={{ left: `calc(${totalPercentage}% - 8px)` }}
        />
      </div>
    </div>
  );
};

export default CapacityProgress;
