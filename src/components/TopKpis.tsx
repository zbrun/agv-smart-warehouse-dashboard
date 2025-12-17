import React from 'react';
import { ClipboardList, CircleCheckBig, TrendingUp, AlertOctagon } from 'lucide-react';

const KpiCard: React.FC<{ 
    label: string; 
    value: number | string; 
    subValue?: string;
    icon: React.ReactNode; 
    color: string 
}> = ({ label, value, subValue, icon, color }) => (
    <div className="relative bg-slate-900/80 border border-slate-700 px-5 py-4 rounded-lg flex items-center justify-between shadow-lg overflow-hidden group h-full">
        <div className={`absolute -right-6 -top-6 w-20 h-20 rounded-full opacity-10 transition-transform group-hover:scale-110 ${color.replace('text-', 'bg-')}`}></div>
        
        <div className="z-10 flex flex-col justify-center">
            <h4 className="text-slate-400 text-sm font-bold tracking-wide mb-1">{label}</h4>
            <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-bold font-mono text-white`}>{value}</span>
                {subValue && <span className="text-xs text-slate-500">{subValue}</span>}
            </div>
        </div>
        <div className={`p-2.5 rounded-lg bg-opacity-10 border border-opacity-20 ${color.replace('text-', 'bg-').replace('text-', 'border-')}`}>
            {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: `w-7 h-7 ${color}` })}
        </div>
    </div>
);

export const TopKpis: React.FC = () => {
    return (
        <div className="grid grid-cols-4 gap-4 h-24 flex-none">
            <KpiCard 
                label="AGV 任务总数" 
                value="1,248" 
                subValue="今日 +12"
                icon={<ClipboardList />} 
                color="text-blue-500" 
            />
            <KpiCard 
                label="任务完成数" 
                value="982" 
                subValue="完成率 78%"
                icon={<CircleCheckBig />} 
                color="text-emerald-500" 
            />
            <KpiCard 
                label="任务执行效率" 
                value="94.2" 
                subValue="综合评分"
                icon={<TrendingUp />} 
                color="text-cyan-500" 
            />
            <KpiCard 
                label="当前故障数" 
                value="2" 
                subValue="待处理"
                icon={<AlertOctagon />} 
                color="text-red-500" 
            />
        </div>
    );
};