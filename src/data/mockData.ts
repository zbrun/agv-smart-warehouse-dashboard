import { ChartDataPoint } from '../types';

export const inOutData: ChartDataPoint[] = Array.from({ length: 28 }, (_, i) => ({
  name: `工位${i + 1}`,
  value: Math.floor(Math.random() * 30) + 5, // 红色海绵数量
  value2: Math.floor(Math.random() * 30) + 5, // 蓝色海绵数量
  value3: Math.floor(Math.random() * 30) + 5, // 黄色海绵数量
}));

export const deviceStatusData: ChartDataPoint[] = [
  { name: '运行中', value: 12 },
  { name: '空闲', value: 5 },
  { name: '充电中', value: 3 },
  { name: '故障', value: 1 },
  { name: '离线', value: 2 },
];

export const efficiencyData: ChartDataPoint[] = Array.from({ length: 12 }, (_, i) => ({
  name: `${i * 2}:00`,
  value: 50 + Math.floor(Math.random() * 205), // Efficiency
  value2: Math.floor(Math.random() * 5), // Fault rate
}));

export const vehicleComparisonData: ChartDataPoint[] = [
  { name: '周一', value: 45, value2: 38 },
  { name: '周二', value: 52, value2: 48 },
  { name: '周三', value: 48, value2: 55 },
  { name: '周四', value: 61, value2: 50 },
  { name: '周五', value: 55, value2: 58 },
  { name: '周六', value: 40, value2: 35 },
  { name: '周日', value: 30, value2: 25 },
];