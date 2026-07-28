import { ChartDataPoint } from '../types';

// Define the API response type
interface CarReportResponse {
  eid: number;
  data: {
    total: number;
    finish: number;
    weekly: string;
    daily: string;
    connect: number;
    run: number;
    charge: number;
    error: number;
    avgday: number;
    totalChargingHours: number;
    totalRunningHours: number;
    avgFaultDurationMinutes: number;
    totalOnlineDays: number;
  };
}

interface FoamConsumeResponse {
  eid: number;
  data: {
   day: {
    list:Array<{}>,
    count:{
      totalVolum:number,
			totalHalfVolume:number,
			totalCompleteVolum:number,
    }
   },
   month:{
     list:Array<{}>,
      count:{
        totalVolum:number,
        totalHalfVolume:number,
        totalCompleteVolum:number,
      }
   }
  };
}
export interface FoamConsumeData {
  day: {
    list:Array<{}>,
    count:{
      totalVolum:number,
			totalHalfVolume:number,
			totalCompleteVolum:number,
    }
   },
   month:{
     list:Array<{}>,
      count:{
        totalVolum:number,
        totalHalfVolume:number,
        totalCompleteVolum:number,
      }
   }
}

interface FoamCurrentResponse {
  eid: number;
  data: {
    list:Array<{}>,
    count:{
      totalVolum:number,
			totalHalfVolume:number,
			totalCompleteVolum:number,
			totalCount:number,
			totalHalfCount:number,
			completeCount:number
    }
   }
};

// Define the actual data structure returned by fetchFoamCurrentData
export interface FoamCurrentData {
  list: Array<{}>;
  count: {
    totalVolum: number;
    totalHalfVolume: number;
    totalCompleteVolum: number;
    totalCount: number;
    totalHalfCount: number;
    completeCount: number;
  };
};

// Define the parsed API data type
interface ParsedCarReportData {
  total: number;
  finish: number;
  weekly: ChartDataPoint[];
  daily: ChartDataPoint[];
  connect: number;
  run: number;
  charge: number;
  error: number;
  errtotal: number;
  avgday: number;
  totalChargingHours: number;
  totalRunningHours: number;
  avgFaultDurationMinutes: number;
  totalOnlineDays: number;
}
export interface ExportAllListItem {
  type: string;
  day_in_vol: number;
  day_in_count: number;
  day_used_count: number;
  day_used_vol: number;
  month_in_vol: number;
  month_in_count: number;
  month_used_count: number;
  month_used_vol: number;
  half_now_count: number;
  half_now_vol: number;
  complete_now_count: number;
  complete_now_vol: number;
}

export interface ExportRailpos {
  name: string;
  used_vol: number;
  used_count: number;
}

export interface ExportRailposListItem {
  type: string;
  railpos: ExportRailpos[];
}

export interface ExportCsvData {
  all_list: ExportAllListItem[];
  railpos_list: ExportRailposListItem[];
}

interface ExportCsvResponse {
  eid: number;
  data: ExportCsvData;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || '';
// Fetch car report data from API
export const fetchCarReportData = async (): Promise<ParsedCarReportData> => {
  try {
    
    const response = await fetch(`${API_BASE_URL}/v1/car/carreport`);
    if (!response.ok) {
      throw new Error(`API request failed with status: ${response.status}`);
    }
    
    const data: CarReportResponse = await response.json();
    
    // Parse JSON strings to arrays
    const parsedData: ParsedCarReportData = {
      ...data.data,
      weekly: JSON.parse(data.data.weekly),
      daily: JSON.parse(data.data.daily),
      errtotal: 0
    };
    
    return parsedData;
  } catch (error) {
    throw error;
  }
};

//新增foamcurrent数据解析
export const fetchFoamCurrentData = async (): Promise<FoamCurrentData> => {
  try {
    
    const response = await fetch(`${API_BASE_URL}/v1/report/invSum?dataType=current`);
    const data: FoamCurrentResponse = await response.json();
    if (data.eid === 0) {
       const currenData: FoamCurrentData = data.data;
       return currenData;
    }
    
    // 如果eid不为0，返回一个默认的空数据结构
    return {
      list: [],
      count: {
        totalVolum: 0,
        totalHalfVolume: 0,
        totalCompleteVolum: 0,
        totalCount: 0,
        totalHalfCount: 0,
        completeCount: 0
      }
    };
  } catch (error) {
    throw error;
  }
};

export const fetchFoamConsumeData = async (): Promise<FoamConsumeData> => {
  try {
    
    const response = await fetch(`${API_BASE_URL}/v1/report/invSum?dataType=consume`);
    
    // 检查响应是否成功
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: FoamConsumeResponse = await response.json();
    console.log("API response:", data);
    
    if (data.eid === 0 && data.data) {
       return data.data;
    }
    // 如果eid不为0或data不存在，返回一个默认的空数据结构
    return {
        day: {
          list: [],
          count: {
            totalVolum: 0,
            totalHalfVolume: 0,
            totalCompleteVolum: 0
          }
        },
        month: {
          list: [],
          count: {
            totalVolum: 0,
            totalHalfVolume: 0,
            totalCompleteVolum: 0
          }
        }
    };
  } catch (error) {
    console.error("Error fetching foam consume data:", error);
    // 发生错误时返回默认的空数据结构
    return {
        day: {
          list: [],
          count: {
            totalVolum: 0,
            totalHalfVolume: 0,
            totalCompleteVolum: 0
          }
        },
        month: {
          list: [],
          count: {
            totalVolum: 0,
            totalHalfVolume: 0,
            totalCompleteVolum: 0
          }
        }
    };
  }
};

// 获取导出报表数据，begin/end 为秒级 Unix 时间戳
export const fetchExportCsvData = async (begin: number, end: number): Promise<ExportCsvData> => {
  const response = await fetch(`${API_BASE_URL}/v1/report/exportcsv?begin=${begin}&end=${end}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: ExportCsvResponse = await response.json();
  if (data.eid !== 0 || !data.data) {
    throw new Error('接口返回异常');
  }

  return data.data;
};
