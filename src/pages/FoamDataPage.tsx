import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { 
  FoamVolumeChart, 
  FoamCountChart, 
  FoamConsumptionChart,
  StorageStatusChart,
  InventoryCapacityChart,
  DeviceStatusChart
} from '../components/charts/DashboardCharts';
import { fetchCarReportData } from '../services/api';
import { ChartDataPoint, PosFoam } from '../types';
import CapacityProgress from '../components/charts/CapacityProgress';

// Mock data for foam-related information
const generateMockFoamData = () => {
  const foamTypes = [
    { name: '高密度A类', code: 'A1', baseVolume: 450, baseCount: 850 },
    { name: '中密度B类', code: 'B1', baseVolume: 380, baseCount: 720 },
    { name: '低密度C类', code: 'C1', baseVolume: 320, baseCount: 620 },
    { name: '特殊用途D类', code: 'D1', baseVolume: 280, baseCount: 480 }
  ];
  
  return foamTypes.map(foam => {
    const volumeVariation = (Math.random() - 0.5) * 100;
    const countVariation = (Math.random() - 0.5) * 200;
    
    return {
      foamType: foam.name,
      totalVolume: Math.round(foam.baseVolume + volumeVariation),
      halfVolume: Math.round(foam.baseVolume * 0.4 + (Math.random() - 0.5) * 60),
      totalCount: Math.round(foam.baseCount + countVariation),
      halfCount: Math.round(foam.baseCount * 0.35 + (Math.random() - 0.5) * 80),
      code: foam.code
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

export const FoamDataPage: React.FC = () => {
  const [apiData, setApiData] = useState<{
    inventory: Record<string, PosFoam[]>;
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
        
        // 为图表组件格式化数据，确保包含必需的ratio字段
        const formattedVolumeData = volumeData.map(item => ({
          ...item,
          ratio: item.halfVolume / item.totalVolume
        }));
        
        const formattedCountData = countData.map(item => ({
          ...item,
          ratio: item.halfCount / item.totalCount
        }));
        
        setFoamVolumeData(formattedVolumeData);
        setFoamCountData(formattedCountData);
        setConsumptionData(consumption);
        setStorageStatusData(storageStatus);
        setCapacityData(capacity);
        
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
        
        // 为图表组件格式化数据，确保包含必需的ratio字段
        const formattedVolumeData = volumeData.map(item => ({
          ...item,
          ratio: item.halfVolume / item.totalVolume
        }));
        
        const formattedCountData = countData.map(item => ({
          ...item,
          ratio: item.halfCount / item.totalCount
        }));
        
        setFoamVolumeData(formattedVolumeData);
        setFoamCountData(formattedCountData);
        setConsumptionData(consumption);
        setStorageStatusData(storageStatus);
        setCapacityData(capacity);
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
      
      // 为图表组件格式化数据，确保包含必需的ratio字段
      const formattedVolumeData = volumeData.map(item => ({
        ...item,
        ratio: item.halfVolume / item.totalVolume
      }));
      
      const formattedCountData = countData.map(item => ({
        ...item,
        ratio: item.halfCount / item.totalCount
      }));
      
      setFoamVolumeData(formattedVolumeData);
      setFoamCountData(formattedCountData);
      setConsumptionData(consumption);
      setStorageStatusData(storageStatus);
      setCapacityData(capacity);
    }, 30000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* 1. Top Row - Foam Volume and Count Charts */}
      <div className="flex-[0.4] min-h-0 grid grid-cols-2 gap-4">
        <Card title="海绵类型立方统计" className="h-full">
          <FoamVolumeChart data={foamVolumeData} />
        </Card>
        <Card title="海绵类型个数统计" className="h-full">
          <FoamCountChart data={foamCountData} />
        </Card>
      </div>

      {/* 2. Middle Row - Consumption and Storage Status */}
      <div className="flex-[0.4] min-h-0 grid grid-cols-2 gap-4">
        <Card title="海绵消耗趋势" className="h-full">
          <FoamConsumptionChart data={consumptionData} />
        </Card>
        <Card title="库位状态分布" className="h-full">
          <DeviceStatusChart  />
        </Card>
      </div>

      {/* 3. Bottom Row - Inventory Capacity */}
      <div className="flex-[0.2] min-h-0">
        <Card title="库存容量状态" className="h-full">
          <CapacityProgress />
        </Card>
      </div>
    </>
  );
};