import { motion } from 'motion/react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  color?: string;
  height?: string;
  animated?: boolean;
}

function getScoreColor(value: number): string {
  if (value >= 85) return 'from-emerald-500 to-teal-400';
  if (value >= 70) return 'from-indigo-500 to-blue-400';
  if (value >= 55) return 'from-orange-500 to-amber-400';
  return 'from-red-500 to-rose-400';
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  showValue = true,
  color,
  height = 'h-2',
  animated = true,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const gradient = color || getScoreColor(pct);

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-sm text-gray-300">{label}</span>}
          {showValue && <span className="text-sm font-medium text-white">{value}{max === 100 ? '%' : `/${max}`}</span>}
        </div>
      )}
      <div className={`w-full ${height} bg-white/10 rounded-full overflow-hidden`}>
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
          initial={animated ? { width: 0 } : { width: `${pct}%` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
