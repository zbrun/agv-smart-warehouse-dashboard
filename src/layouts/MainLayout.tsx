import React from 'react';
import { Header } from '../components/Header';
import { useLocation } from 'react-router-dom';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const location = useLocation();
  
  return (
    <div className="h-screen w-screen bg-[#020617] text-slate-200 flex flex-col overflow-hidden selection:bg-cyan-500/30">
      
      {/* 1. Header Area - Fixed Height */}
      <Header />

      <main className="flex-1 p-4 flex flex-col gap-4 overflow-hidden">
        {children}
      </main>
    </div>
  );
};