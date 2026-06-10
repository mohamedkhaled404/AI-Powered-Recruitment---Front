import React from 'react';

type BadgeColor = 'green' | 'blue' | 'orange' | 'red' | 'purple' | 'gray' | 'cyan' | 'indigo';

interface BadgeProps {
  color?: BadgeColor;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const colorStyles: Record<BadgeColor, string> = {
  green: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  red: 'bg-red-500/20 text-red-400 border-red-500/30',
  purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  gray: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  cyan: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  indigo: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
};

const dotColorStyles: Record<BadgeColor, string> = {
  green: 'bg-emerald-400',
  blue: 'bg-blue-400',
  orange: 'bg-orange-400',
  red: 'bg-red-400',
  purple: 'bg-purple-400',
  gray: 'bg-gray-400',
  cyan: 'bg-cyan-400',
  indigo: 'bg-indigo-400',
};

export function getStatusColor(status: string): BadgeColor {
  const map: Record<string, BadgeColor> = {
    active: 'green',
    hired: 'green',
    passed: 'green',
    strong_hire: 'green',
    hire: 'blue',
    in_progress: 'blue',
    interview: 'blue',
    screening: 'blue',
    paused: 'orange',
    pending: 'orange',
    offer: 'orange',
    new: 'indigo',
    hold: 'orange',
    no_hire: 'red',
    rejected: 'red',
    failed: 'red',
    closed: 'gray',
    draft: 'gray',
  };
  return map[status] || 'gray';
}

export function formatStatus(status: string): string {
  return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

export default function Badge({ color = 'gray', children, className = '', dot = false }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorStyles[color]} ${className}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColorStyles[color]}`} />}
      {children}
    </span>
  );
}
