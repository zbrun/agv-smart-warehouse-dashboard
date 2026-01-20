import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { InventoryFoamChart } from '../components/charts/DashboardCharts';
import { FoamVolumeChart } from '../components/charts/FoamVolumeChart';
import InventoryFoamTypePieChart from '../components/charts/InventoryFoamTypePieChart';
import { fetchFoamCurrentData,FoamCurrentData,fetchFoamConsumeData,FoamConsumeData } from '../services/api';

export const FoamDataPage: React.FC = () => {
  const [apiData, setApiData] = useState<{
    inventory: Record<string, any[]>;
  }>({
    inventory: {}
  });
  
  const [foamVolumeData, setFoamVolumeData] = useState<FoamConsumeData>({
    day: {
      list: [],
      count: {
        totalVolum: 0,
        totalHalfVolume: 0,
        totalCompleteVolum: 0,
      }
    },
    month: {
      list: [],
      count: {
        totalVolum: 0,
        totalHalfVolume: 0,
        totalCompleteVolum: 0,
      }
    }
  });
  const [foamCountData, setFoamCountData] = useState<any[]>([]);
  const [inventoryFoamData, setInventoryFoamData] = useState<FoamCurrentData>({
    list: [],
    count: {
      totalVolum: 0,
      totalHalfVolume: 0,
      totalCompleteVolum: 0,
      totalCount: 0,
      totalHalfCount: 0,
      completeCount: 0,
    }
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        // 尝试从API获取数据，如果失败则继续使用模拟数据
        const currentData = await fetchFoamCurrentData();
        const consumeData = await fetchFoamConsumeData();
        setFoamVolumeData(consumeData);
        setInventoryFoamData(currentData);
      } catch (error) {
        console.error("Error loading data:", error);
      }
    };
    
    // 立即加载数据
    loadData();
    
    // 设置定时器，每30秒重新加载数据
    const intervalId = setInterval(loadData, 30000);
    
    // 清理函数，在组件卸载时清除定时器
    return () => clearInterval(intervalId);
  }, []);

  // 监听 foamVolumeData 的变化
  useEffect(() => {
    console.log("foamVolumeData updated:", foamVolumeData);
  }, [foamVolumeData]);

  return (
    <div className="flex h-full w-full gap-2">
      {/* 左侧70% */}
      <div className="w-[70%] min-h-0 flex flex-col gap-2">
        {/* 左侧卡片1 */}
          <div className="flex-[1] min-h-0">
          <Card 
            title="绵种当前库存" 
            className="h-full"
            headerAction={
              <div className="flex gap-1 text-xs">
                {/* 第一列 */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-10">总体积:</span>
                    <span className="text-white font-bold">{(inventoryFoamData.count.totalVolum / 1e9).toFixed(2)} m³</span>
                  </div>
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-10">总个数:</span>
                    <span className="text-white font-bold">{inventoryFoamData.count.totalCount} 个</span>
                  </div>
                </div>
                
                {/* 第二列 */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-14">整泡体积:</span>
                    <span className="text-white font-bold">{(inventoryFoamData.count.totalCompleteVolum / 1e9).toFixed(2)} m³</span>
                  </div>
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-14">整泡个数:</span>
                    <span className="text-white font-bold">{inventoryFoamData.count.completeCount} 个</span>
                  </div>
                </div>
                
                {/* 第三列 */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-14">半泡体积:</span>
                    <span className="text-white font-bold">{(inventoryFoamData.count.totalHalfVolume / 1e9).toFixed(2)} m³</span>
                  </div>
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-14">半泡个数:</span>
                    <span className="text-white font-bold">{inventoryFoamData.count.totalHalfCount} 个</span>
                  </div>
                </div>
              </div>
            }
          >
            <InventoryFoamChart data={inventoryFoamData.list} />
          </Card>
        </div>
        <div className="flex-[1] min-h-0">
          <Card 
            title="绵种当日用量" 
            className="h-full"
            headerAction={
              <div className="flex items-end gap-1 text-xs">
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">总体积:</span>
                  <span className="text-white font-bold ml-1">{(foamVolumeData.day.count.totalVolum / 1e9).toFixed(2)} m³</span>
                </div>
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">整泡体积:</span>
                  <span className="text-white font-bold ml-1">{(foamVolumeData.day.count.totalCompleteVolum / 1e9).toFixed(2)} m³</span>
                </div>
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">半泡体积:</span>
                  <span className="text-white font-bold ml-1">{(foamVolumeData.day.count.totalHalfVolume / 1e9).toFixed(2)} m³</span>
                </div>
              </div>
            }
          >
            {/* 绵种当日用量 */}
            <FoamVolumeChart data={foamVolumeData.day.list} type="day"/>
          </Card>
        </div>
        {/* 左侧卡片2 */}
        <div className="flex-[1] min-h-0">
          <Card 
            title="绵种月度用量" 
            className="h-full"
            headerAction={
              <div className="flex  items-end gap-1 text-xs">
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">总体积:</span>
                  <span className="text-white font-bold ml-1">{(foamVolumeData.month.count.totalVolum / 1e9).toFixed(2)} m³</span>
                </div>
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">整泡体积:</span>
                  <span className="text-white font-bold ml-1">{(foamVolumeData.month.count.totalCompleteVolum / 1e9).toFixed(2)} m³</span>
                </div>
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">半泡体积:</span>
                  <span className="text-white font-bold ml-1">{(foamVolumeData.month.count.totalHalfVolume / 1e9).toFixed(2)} m³</span>
                </div>
              </div>
            }
          >
            <FoamVolumeChart data={foamVolumeData.month.list} type="month" />
          </Card>
        </div>
        {/* 左侧卡片3 */}
      
      </div>
      
      {/* 右侧30% */}
      <div className="w-[30%] min-h-0 flex flex-col gap-2">
        {/* 右侧卡片1 */}
         <div className="flex-[1] min-h-0">
           <Card title="库存绵种占比" className="h-full" showRoundedCorners={false}>
            <InventoryFoamTypePieChart data={inventoryFoamData.list}/>
          </Card>
        </div>
        <div className="flex-[1] min-h-0">
            <Card title="日消耗绵种占比" className="h-full" showRoundedCorners={false}>
            <InventoryFoamTypePieChart data={foamVolumeData.day.list}/>
          </Card>
        </div>
        {/* 右侧卡片2：绵种占比 */}
        <div className="flex-[1] min-h-0">
              <Card title="月消耗绵种占比" className="h-full" showRoundedCorners={false}>
            <InventoryFoamTypePieChart data={foamVolumeData.month.list}/>
          </Card>
        </div>
        {/* 右侧卡片3：绵种库存比例图 */}
       
      </div>
    </div>
  );
};