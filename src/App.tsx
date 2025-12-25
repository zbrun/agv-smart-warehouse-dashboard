import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TopKpis } from './components/TopKpis';
import { Card } from './components/Card';
import { OperationalStats } from './components/OperationalStats';
import { 
  PosBoundChart, 
  DeviceStatusChart, 
  EfficiencyChart, 
  VehicleComparisonChart,
  InventoryRadialChart
} from './components/charts/DashboardCharts';
import { fetchCarReportData } from './services/api';
import { MoreHorizontal } from 'lucide-react';
import { ChartDataPoint, PosFoam } from './types';

const App: React.FC = () => {
  const [apiData, setApiData] = useState<{
    total: number;
    finish: number;
    weekly: ChartDataPoint[];
    daily: ChartDataPoint[];
    deviceStatus: ChartDataPoint[];
    connect: number;
    run: number;
    charge: number;
    error: number;
    errtotal: number;
    avgday: number;
  }>({
    total: 0,
    finish: 0,
    weekly: [],
    daily: [],
    inventory: {},
    deviceStatus: [],
    connect: 10000,
    run: 0,
    charge: 0,
    error: 0,
    errtotal: 0,
    avgday: 0
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchCarReportData();
        console.log('API数据获取成功:', data);
        setApiData(data);
      } catch (error) {
        console.error('获取数据失败:', error);
      }
    };
    
    // Initial load
    loadData();
  
    // Set up polling
    const pollingInterval = parseInt(process.env.POLLING_INTERVAL_MS || '5000') || 5000;
    const timer = setInterval(loadData, pollingInterval);
    
    // Clean up timer on unmount
    return () => clearInterval(timer);
  }, []);
  const posData: Record<string, PosFoam[]> = apiData.inventory;
  
  return (
    <div className="h-screen w-screen bg-[#020617] text-slate-200 flex flex-col overflow-hidden selection:bg-cyan-500/30">
      
      {/* 1. Header Area - Fixed Height */}
      <Header />

      <main className="flex-1 p-4 flex flex-col gap-4 overflow-hidden">
        
        {/* 2. Top KPI Cards - Fixed Height */}
        <TopKpis 
          total={apiData.total} 
          finish={apiData.finish} 
          error={apiData.error} 
          errtotal={apiData.errtotal}
          avgday={apiData.avgday}
          connect={apiData.connect}
          run={apiData.run}
        />

        {/* 3. Middle Section - Fills available space (approx 55%) */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-4">
          
          {/* 比例图 */}
          <div className="col-span-3 flex flex-col gap-4">
            <Card title="库位实时状态" className="flex-[0.5]">
               <DeviceStatusChart data={apiData.deviceStatus} />
            </Card>
            {/* agv车运行状态 */}
            <Card title="运行状态统计" className="flex-[0.5]">
               <OperationalStats 
                 totalChargingSeconds={apiData.charge} 
                 totalRunningSeconds={apiData.run} 
                 avgFaultDurationSeconds={apiData.error} 
                 totalOnlineSeconds={apiData.connect} 
               />
            </Card>
          </div>

          {/* 库位海绵*/}
          <div className="col-span-6 flex flex-col">
             <Card title="库位海绵统计" className="h-full" headerAction={<button className="text-cyan-400 hover:text-white"><MoreHorizontal size={18} /></button>}>
                <PosBoundChart data={apiData.posData} />
             </Card>
          </div>

          {/* Right Column: Inventory & Comparisons */}
          <div className="col-span-3 flex flex-col gap-4">
             <Card title="库存容量状态" className="flex-[0.4]">
                <InventoryRadialChart used={8450} total={12000} />
             </Card>
             <Card title="车辆任务对比" className="flex-[0.6]">
                <VehicleComparisonChart data={apiData.weekly} />
             </Card>
          </div>
        </div>

        {/* 4. Bottom Section - Swapped to Efficiency Trend, Task List removed */}
        <div className="flex-[0.5] min-h-0 flex flex-col">
           <Card title="日内任务执行趋势" className="h-full" headerAction={<div className="flex gap-2 text-[10px]"><span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div> 效率 %</span><span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> 故障率 %</span></div>}>
              <EfficiencyChart data={apiData.daily} />
           </Card>
        </div>

      </main>
    </div>
  );
};

export default App;