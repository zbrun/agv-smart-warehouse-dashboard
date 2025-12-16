import React from 'react';
import { Header } from './components/Header';
import { TopKpis } from './components/TopKpis';
import { Card } from './components/Card';
import { OperationalStats } from './components/OperationalStats';
import { 
  InOutBoundChart, 
  DeviceStatusChart, 
  EfficiencyChart, 
  VehicleComparisonChart,
  InventoryRadialChart
} from './components/charts/DashboardCharts';
import { 
  inOutData, 
  deviceStatusData, 
  efficiencyData, 
  vehicleComparisonData 
} from './data/mockData';
import { MoreHorizontal } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="h-screen w-screen bg-[#020617] text-slate-200 flex flex-col overflow-hidden selection:bg-cyan-500/30">
      
      {/* 1. Header Area - Fixed Height */}
      <Header />

      <main className="flex-1 p-4 flex flex-col gap-4 overflow-hidden">
        
        {/* 2. Top KPI Cards - Fixed Height */}
        <TopKpis />

        {/* 3. Middle Section - Fills available space (approx 55%) */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-4">
          
          {/* Left Column: Device Status & Operational Stats */}
          <div className="col-span-3 flex flex-col gap-4">
            <Card title="AGV 实时状态" className="flex-[0.5]">
               <DeviceStatusChart data={deviceStatusData} />
            </Card>
            <Card title="运行状态统计" className="flex-[0.5]">
               <OperationalStats />
            </Card>
          </div>

          {/* Center Column: Swapped to In/Out Stats (renamed) */}
          <div className="col-span-6 flex flex-col">
             <Card title="库位出入库统计" className="h-full" headerAction={<button className="text-cyan-400 hover:text-white"><MoreHorizontal size={18} /></button>}>
                <InOutBoundChart data={inOutData} />
             </Card>
          </div>

          {/* Right Column: Inventory & Comparisons */}
          <div className="col-span-3 flex flex-col gap-4">
             <Card title="库存容量状态" className="flex-[0.4]">
                <InventoryRadialChart used={8450} total={12000} />
             </Card>
             <Card title="车辆任务对比 (近7天)" className="flex-[0.6]">
                <VehicleComparisonChart data={vehicleComparisonData} />
             </Card>
          </div>
        </div>

        {/* 4. Bottom Section - Swapped to Efficiency Trend, Task List removed */}
        <div className="flex-[0.6] min-h-0 flex flex-col">
           <Card title="任务执行效率趋势" className="h-full" headerAction={<div className="flex gap-2 text-[10px]"><span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> 效率 %</span><span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> 故障率 %</span></div>}>
              <EfficiencyChart data={efficiencyData} />
           </Card>
        </div>

      </main>
    </div>
  );
};

export default App;