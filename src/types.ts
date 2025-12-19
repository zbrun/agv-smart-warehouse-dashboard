import React from 'react';

export interface ChartDataPoint {
  name?: string;
  time?: string;
  value: number;
  value2?: number;
  value3?: number;
}

export interface AGVStatus {
  id: string;
  status: 'Running' | 'Idle' | 'Charging' | 'Error' | 'Offline';
  battery: number;
  location: string;
}

export interface KPIData {
  label: string;
  value: string | number;
  unit?: string;
  trend?: number; // percentage
  icon?: React.ReactNode;
  color?: string;
}