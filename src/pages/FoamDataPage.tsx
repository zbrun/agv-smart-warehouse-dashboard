import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { 
  FoamVolumeChart, 
  InventoryFoamChart
} from '../components/charts/DashboardCharts';
import { InventoryRatioChart } from '../components/charts/InventoryRatioChart';
import InventoryFoamTypePieChart from '../components/charts/InventoryFoamTypePieChart';
import HalfFoamCountRatioPieChart from '../components/charts/HalfFoamCountRatioPieChart';
import { fetchCarReportData } from '../services/api';

// Mock data for foam-related information
const generateMockFoamData = () => {
  const foamTypes = [
    { name: 'C3235/32普通',  baseVolume: 450, baseCount: 850 },
    { name: 'CC3525/美阻35', baseVolume: 380, baseCount: 720 },
    { name: 'C3525/35普通',  baseVolume: 320, baseCount: 620 },
    { name: 'H2506/A6普通',  baseVolume: 280, baseCount: 480 },
    { name: 'BC2825/20英阻',  baseVolume: 240, baseCount: 400 },
    { name: '2820',  baseVolume: 280, baseCount: 480 },
    { name: 'C3730/37普通',  baseVolume: 450, baseCount: 850 },
    { name: 'C2617/A7普通',  baseVolume: 400, baseCount: 800 },
    { name: 'BC3630/32英阻',  baseVolume: 360, baseCount: 720 },
    { name: 'BC3922A蓝/英阻35',  baseVolume: 390, baseCount: 780 },
    { name: '2217白',  baseVolume: 220, baseCount: 440 },
    { name: 'CH3218/A5美阻',  baseVolume: 320, baseCount: 620 },
    { name: 'C4045/38普通',  baseVolume: 400, baseCount: 800 },
    { name: 'C1620A绿/16普通',  baseVolume: 160, baseCount: 320 },
    { name: 'BL48白/英阻记忆绵',  baseVolume: 480, baseCount: 960 },
    { name: 'BH3818A蓝/英阻A5',  baseVolume: 380, baseCount: 720 },
    { name: 'H3218/A5普通',  baseVolume: 320, baseCount: 620 },
    { name: '3048',  baseVolume: 300, baseCount: 600 },
    { name: 'CC3430/32美阻',  baseVolume: 340, baseCount: 700 },
    { name: '2835',  baseVolume: 280, baseCount: 480 },
  ];
  
  return foamTypes.map(foam => {
    return {
      foamType: foam.name,
      totalVolume: foam.baseVolume,
      totalCount:foam.baseCount,
    };
  });
};

const generateConsumptionData = () => {
  const foamTypes = ['高密度A类', '中密度B类', '低密度C类', '特殊用途D类'];
  const consumptionData = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // 为每个海绵类型生成消耗数据
    foamTypes.forEach(foamType => {
      consumptionData.push({
        foamType,
        consumedVolume: Math.round((Math.random() * 80 + 20) * 10) / 10,
        date: date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
      });
    });
  }
  
  return consumptionData;
};

const generateStorageStatusData = () => {
  const totalPositions = 48;
  const fullPositions = Math.floor(totalPositions * 0.45); // 45%满库位
  const partialPositions = Math.floor(totalPositions * 0.35); // 35%未满库位
  const emptyPositions = totalPositions - fullPositions - partialPositions; // 20%空库位
  
  return {
    full: fullPositions,
    partial: partialPositions,
    empty: emptyPositions
  };
};

const generateCapacityData = () => {
  const foamTypes = [
    { category: '高密度A类', totalCapacity: 1200, color: '#06b6d4' },
    { category: '中密度B类', totalCapacity: 1000, color: '#8b5cf6' },
    { category: '低密度C类', totalCapacity: 800, color: '#10b981' },
    { category: '特殊用途D类', totalCapacity: 600, color: '#f59e0b' }
  ];
  
  return foamTypes.map(foam => {
    const usageRate = Math.random() * 0.4 + 0.4; // 使用率在40%-80%之间
    const usedCapacity = Math.round(foam.totalCapacity * usageRate);
    const availableCapacity = foam.totalCapacity - usedCapacity;
    
    return {
      ...foam,
      usedCapacity,
      availableCapacity,
      usageRate: Math.round(usageRate * 100)
    };
  });
};

// 生成库存绵种数据
const generateInventoryFoamData = () => {
  const foamTypes = [
    'C3235/32普通',
    'CC3525/美阻35',
    'C3525/35普通',
    'H2506/A6普通',
    'BC2825/20英阻',
    '2820',
    'C3730/37普通'
  ];
  
  return foamTypes.map(foamType => {
    // 随机生成库存数据
    const totalCubes = Math.round(Math.random() * 200 + 100);
    // 计算整泡和半泡的立方数（假设整泡占60%，半泡占40%）
    const fullCubes = Math.round(totalCubes * (Math.random() * 0.3 + 0.5));
    const halfCubes = totalCubes - fullCubes;
    
    // 随机生成个数数据
    const totalCount = Math.round(Math.random() * 50 + 20);
    // 计算整泡和半泡的个数（假设整泡占70%，半泡占30%）
    const fullCount = Math.round(totalCount * (Math.random() * 0.2 + 0.6));
    const halfCount = totalCount - fullCount;
    
    return {
      foamType,
      totalCubes,
      fullCubes,
      halfCubes,
      totalCount,
      fullCount,
      halfCount
    };
  });
};

export const FoamDataPage: React.FC = () => {
  const [apiData, setApiData] = useState<{
    inventory: Record<string, any[]>;
  }>({
    inventory: {}
  });
  
  const [foamVolumeData, setFoamVolumeData] = useState<any[]>([]);
  const [foamCountData, setFoamCountData] = useState<any[]>([]);
  const [consumptionData, setConsumptionData] = useState<any[]>([]);
  const [storageStatusData, setStorageStatusData] = useState({
    full: 0,
    partial: 0,
    empty: 0
  });
  const [capacityData, setCapacityData] = useState<any[]>([]);
  const [inventoryFoamData, setInventoryFoamData] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        // 尝试从API获取数据，如果失败则继续使用模拟数据
        const data = await fetchCarReportData();
        console.log('API数据获取成功:', data);
        setApiData(data);
        
        // 使用改进的模拟数据生成器
        const volumeData = generateMockFoamData();
        const countData = generateMockFoamData(); // 可以生成不同的数据
        const consumption = generateConsumptionData();
        const storageStatus = generateStorageStatusData();
        const capacity = generateCapacityData();
        const inventoryData = generateInventoryFoamData();
        
      
        setFoamVolumeData(volumeData);
        setFoamCountData(countData);
        setConsumptionData(consumption);
        setStorageStatusData(storageStatus);
        setCapacityData(capacity);
        setInventoryFoamData(inventoryData);
        
        console.log('海绵数据模拟完成:', {
          volumeData,
          countData,
          consumption,
          storageStatus,
          capacity
        });
        
      } catch (error) {
        console.log('API数据获取失败，使用模拟数据:', error);
        
        // 即使API失败，也生成模拟数据
        const volumeData = generateMockFoamData();
        const countData = generateMockFoamData();
        const consumption = generateConsumptionData();
        const storageStatus = generateStorageStatusData();
        const capacity = generateCapacityData();
        const inventoryData = generateInventoryFoamData();
        
        
        setFoamVolumeData(volumeData);
        setFoamCountData(countData);
        setConsumptionData(consumption);
        setStorageStatusData(storageStatus);
        setCapacityData(capacity);
        setInventoryFoamData(inventoryData);
      }
    };
    
    // 立即加载数据
    loadData();
    
    // 设置定时刷新（每30秒）
    const timer = setInterval(() => {
      const volumeData = generateMockFoamData();
      const countData = generateMockFoamData();
      const consumption = generateConsumptionData();
      const storageStatus = generateStorageStatusData();
      const capacity = generateCapacityData();
      const inventoryData = generateInventoryFoamData();
      
      setFoamVolumeData(volumeData);
      setFoamCountData(countData);
      setConsumptionData(consumption);
      setStorageStatusData(storageStatus);
      setCapacityData(capacity);
      setInventoryFoamData(inventoryData);
    }, 30000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-full w-full gap-2">
      {/* 左侧70% */}
      <div className="w-[70%] min-h-0 flex flex-col gap-2">
        {/* 左侧卡片1 */}
        <div className="flex-[1] min-h-0">
          <Card 
            title="绵种当日用量" 
            className="h-full"
            headerAction={
              <div className="flex items-end gap-1 text-xs">
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">总体积:</span>
                  <span className="text-white font-bold ml-1">{foamVolumeData.reduce((sum, item) => sum + item.totalVolume, 0)} m³</span>
                </div>
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">整泡体积:</span>
                  <span className="text-white font-bold ml-1">{foamVolumeData.reduce((sum, item) => sum + item.fullVolume, 0)} m³</span>
                </div>
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">半泡体积:</span>
                  <span className="text-white font-bold ml-1">{foamVolumeData.reduce((sum, item) => sum + item.halfVolume, 0)} m³</span>
                </div>
              </div>
            }
          >
            {/* 绵种当日用量 */}
            <FoamVolumeChart data={foamVolumeData} type="day"/>
          </Card>
        </div>
        {/* 左侧卡片2 */}
        <div className="flex-[1] min-h-0">
          <Card 
            title="绵种月度累计用量" 
            className="h-full"
            headerAction={
              <div className="flex  items-end gap-1 text-xs">
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">总体积:</span>
                  <span className="text-white font-bold ml-1">{foamCountData.reduce((sum, item) => sum + item.totalVolume, 0)} m³</span>
                </div>
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">整泡体积:</span>
                  <span className="text-white font-bold ml-1">{foamCountData.reduce((sum, item) => sum + item.fullVolume, 0)} m³</span>
                </div>
                <div className="px-2 py-1 rounded">
                  <span className="text-slate-400">半泡体积:</span>
                  <span className="text-white font-bold ml-1">{foamCountData.reduce((sum, item) => sum + item.halfVolume, 0)} m³</span>
                </div>
              </div>
            }
          >
            <FoamVolumeChart data={foamCountData} type="month" />
          </Card>
        </div>
        {/* 左侧卡片3 */}
        <div className="flex-[1] min-h-0">
          <Card 
            title="绵种库存" 
            className="h-full"
            headerAction={
              <div className="flex gap-1 text-xs">
                {/* 第一列 */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-10">总体积:</span>
                    <span className="text-white font-bold">{inventoryFoamData.reduce((sum, item) => sum + item.totalCubes, 0)} m³</span>
                  </div>
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-10">总个数:</span>
                    <span className="text-white font-bold">{inventoryFoamData.reduce((sum, item) => sum + item.totalCount, 0)} 个</span>
                  </div>
                </div>
                
                {/* 第二列 */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-14">整泡体积:</span>
                    <span className="text-white font-bold">{inventoryFoamData.reduce((sum, item) => sum + item.fullCubes, 0)} m³</span>
                  </div>
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-14">整泡个数:</span>
                    <span className="text-white font-bold">{inventoryFoamData.reduce((sum, item) => sum + item.fullCount, 0)} 个</span>
                  </div>
                </div>
                
                {/* 第三列 */}
                <div className="flex flex-col gap-1">
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-14">半泡体积:</span>
                    <span className="text-white font-bold">{inventoryFoamData.reduce((sum, item) => sum + item.halfCubes, 0)} m³</span>
                  </div>
                  <div className="px-2 py-1 rounded flex">
                    <span className="text-slate-400 w-14">半泡个数:</span>
                    <span className="text-white font-bold">{inventoryFoamData.reduce((sum, item) => sum + item.halfCount, 0)} 个</span>
                  </div>
                </div>
              </div>
            }
          >
            <InventoryFoamChart data={inventoryFoamData} />
          </Card>
        </div>
      </div>
      
      {/* 右侧30% */}
      <div className="w-[30%] min-h-0 flex flex-col gap-2">
        {/* 右侧卡片1 */}
        <div className="flex-[1] min-h-0">
          <Card title="半泡占比" className="h-full" showRoundedCorners={false}>
            <HalfFoamCountRatioPieChart data={inventoryFoamData} />
          </Card>
        </div>
        {/* 右侧卡片2：库存绵种占比 */}
        <div className="flex-[1] min-h-0">
          <Card title="绵种占比" className="h-full" showRoundedCorners={false}>
            <InventoryFoamTypePieChart data={inventoryFoamData} />
          </Card>
        </div>
        {/* 右侧卡片3：绵种库存比例图 */}
        <div className="flex-[1] min-h-0">
          <Card title="库存占比" className="h-full" showRoundedCorners={false}>
            <InventoryRatioChart data={inventoryFoamData} />
          </Card>
        </div>
      </div>
    </div>
  );
};