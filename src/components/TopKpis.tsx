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
        <div className={`p-2.5 rounded-lg bg-opacity-10 border border-opacity-20 ${color}`}>
            {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: `w-7 h-7 ${color}` })}
        </div>
    </div>
);

export const TopKpis: React.FC<{ total: number; finish: number; error: number; errtotal?: number; avgday: number }> = ({ total, finish, error,errtotal ,avgday }) => {
    // 计算完成率
    const completionRate = total > 0 ? Math.round((finish / total) * 100) : 0;
    
    // 计算任务执行效率
    // 公式：效率 = 完成率 * (1 - 故障率) * (当前完成任务数/平均任务数) * 100
    // 约束在0-100之间，确保结果合理
    const calculateEfficiency = () => {
        if (total === 0) return 0;
        
        const completionRatio = finish / total;
        const errorRatio = errtotal / total;
        const avgdayRatio = Math.min(finish / avgday, 2); // 最多是平均值的2倍，避免过高
        
        // 基础效率计算：完成率 * (1 - 故障率权重) * 与平均水平的比较
        let efficiency = completionRatio * (1 - errorRatio * 0.5) * avgdayRatio * 100;
        
        // 确保效率在0-100之间
        return Math.round(Math.max(0, Math.min(100, efficiency)));
    };
    
    const efficiency = calculateEfficiency();
    
    return (
        <div className="grid grid-cols-4 gap-4 h-24 flex-none">
            <KpiCard 
                label="AGV 任务总数" 
                value={total} 
                subValue="调度任务数"
                icon={<ClipboardList />} 
                color="text-blue-500" 
            />
            <KpiCard 
                label="任务完成数" 
                value={finish} 
                subValue={`完成率 ${completionRate}%`}
                icon={<CircleCheckBig />} 
                color="text-emerald-500" 
            />
            <KpiCard 
                label="任务执行效率" 
                value={`${efficiency}`} 
                subValue="综合评分"
                icon={<TrendingUp />} 
                color="text-cyan-500" 
            />
            <KpiCard 
                label="当前故障数" 
                value={`${errtotal}`} 
                subValue="失败任务数"
                icon={<AlertOctagon />} 
                color="text-red-500" 
            />
        </div>
    );
};