import React from 'react';

export interface ChartDataPoint {
  name?: string;
  time?: string;
  value: number;
  value1?: number;
  value2?: number;
  value3?: number;
}
export interface PosFoam {
  ftname: string
  color: string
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