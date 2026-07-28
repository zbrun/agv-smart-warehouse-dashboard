import React, { useState, useEffect } from 'react';
import { MonitorCheck, BarChart3, Database, Download } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ExportModal } from './ExportModal';

export const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());
  // 控制导出弹窗的显示状态
  const [exportOpen, setExportOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { path: '/', label: '库存数据', icon: BarChart3 },
  ];

  const isActivePath = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="relative h-22 flex-none flex items-center justify-between px-6 bg-slate-900 border-b border-slate-800 shadow-[0_4px_20px_rgba(0,0,0,0.5)] z-50">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-1/2 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-slate-800"></div>
      </div>

      <div className="flex items-center gap-4">
        <div className="p-2">
           <img src="/image/logo.png" className="w-10 h-10" />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-400 uppercase">
            杭州外贸海绵数字化库存
          </h1>
          <p className="text-[10px] text-slate-400 tracking-widest">WCS 中央监控大屏</p>
        </div>
      </div>

      {/* Navigation Menu */}
      {/* <div className="flex items-center gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = isActivePath(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Icon size={16} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div> */}

      <div className="flex items-center gap-6">
         <div className="flex flex-col items-end">
             <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold bg-emerald-900/20 px-3 py-1 rounded-full border border-emerald-500/20">
                <MonitorCheck size={14} />
                <span>系统正常运行</span>
             </div>
         </div>
         <button
           onClick={() => setExportOpen(true)}
           className="flex items-center gap-2 text-cyan-400 text-xs font-bold bg-cyan-900/20 px-3 py-2 rounded-lg border border-cyan-500/20 hover:bg-cyan-900/40 hover:border-cyan-500/40 transition-colors"
         >
           <Download size={14} />
           <span>导出</span>
         </button>
         <div className="text-right">
          <div className="text-2xl font-mono font-bold text-white leading-none">
            {time.toLocaleTimeString('zh-CN', { hour12: false })}
          </div>
          <div className="text-xs text-cyan-600 mt-0.5">
            {time.toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} />
    </header>
  );
};