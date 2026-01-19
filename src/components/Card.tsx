import React from 'react';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  headerAction?: React.ReactNode;
  showRoundedCorners?: boolean;
}

export const Card: React.FC<CardProps> = ({ title, children, className = '', headerAction, showRoundedCorners = true }) => {
  return (
    <div className={`relative bg-slate-900/60 border border-slate-700/50 backdrop-blur-sm rounded-lg flex flex-col overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.3)] ${className}`}>
      {/* Decorative Corner Markers */}
      {showRoundedCorners && (
        <>
          <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400 rounded-tl-sm"></div>
          <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400 rounded-tr-sm"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400 rounded-bl-sm"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400 rounded-br-sm"></div>
        </>
      )}
      
      {title && (
        <div className="flex items-center px-4 py-3 border-b border-slate-700/50 bg-slate-800/30">
          {headerAction ? (
            <>
              <h3 className="text-cyan-400 font-bold text-lg tracking-wider uppercase flex items-center gap-2 flex-grow justify-center">
                {title}
              </h3>
              <div className="ml-4">
                {headerAction}
              </div>
            </>
          ) : (
            <h3 className="text-cyan-400 font-bold text-lg tracking-wider uppercase flex items-center gap-2 mx-auto">
              {title}
            </h3>
          )}
        </div>
      )}
      <div className="flex-1 p-4 overflow-hidden relative">
        {children}
      </div>
    </div>
  );
};
