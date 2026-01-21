
import React from 'react';

interface IndicatorProps {
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
}

const IndicatorCard: React.FC<IndicatorProps> = ({ label, value, change, isPositive }) => (
  <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
    <p className="text-slate-400 text-sm font-medium">{label}</p>
    <div className="flex items-baseline gap-2 mt-1">
      <span className="text-2xl font-bold tracking-tight">{value}</span>
      <span className={`text-xs font-semibold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
        {isPositive ? '▲' : '▼'} {change}
      </span>
    </div>
  </div>
);

export default IndicatorCard;
