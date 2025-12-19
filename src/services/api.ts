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
  avgday: number;
}

// API URL
const API_URL = 'http://192.168.2.8:8081/v1/car/carreport';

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
      daily: JSON.parse(data.data.daily)
    };
    
    return parsedData;
  } catch (error) {
    console.error('Error fetching car report data:', error);
    // Return default data if API fails
    return {
      total: 0,
      finish: 0,
      weekly: [],
      daily: [],
      connect: 0,
      run: 0,
      charge: 0,
      error: 0,
      avgday: 0
    };
  }
};
