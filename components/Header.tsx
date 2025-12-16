import React, { useState, useEffect } from 'react';
import { Database, MonitorCheck } from 'lucide-react';

export const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="relative h-16 flex-none flex items-center justify-between px-6 bg-slate-900 border-b border-slate-800 shadow-[0_4px_20px_rgba(0,0,0,0.5)] z-50">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-1/2 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-slate-800"></div>
      </div>

      <div className="flex items-center gap-4">
        <div className="p-2 bg-cyan-500/10 rounded border border-cyan-500/30">
           <Database className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-400 uppercase">
            WMS 智能车间管理系统
          </h1>
          <p className="text-[10px] text-slate-400 tracking-widest">AGV 中央监控大屏</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
         <div className="flex flex-col items-end">
             <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold bg-emerald-900/20 px-3 py-1 rounded-full border border-emerald-500/20">
                <MonitorCheck size={14} />
                <span>系统正常运行</span>
             </div>
         </div>
         <div className="text-right">
          <div className="text-2xl font-mono font-bold text-white leading-none">
            {time.toLocaleTimeString('zh-CN', { hour12: false })}
          </div>
          <div className="text-xs text-cyan-600 mt-0.5">
            {time.toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </header>
  );
};