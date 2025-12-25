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

// API URL from .env
const API_URL = (import.meta as any).env?.VITE_API_URL || 'http://192.168.2.201:8081/v1/car/carreport';

// Fetch car report data from API
export const fetchCarReportData = async (): Promise<ParsedCarReportData> => {
  try {
    const response = await fetch(API_URL);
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
