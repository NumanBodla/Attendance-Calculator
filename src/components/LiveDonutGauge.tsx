import React from 'react';
import { AttendanceStatus } from '../utils/attendanceMath';

interface LiveDonutGaugeProps {
  percentage: number | null;
  target: number;
  status: AttendanceStatus;
  label?: string;
}

export const LiveDonutGauge: React.FC<LiveDonutGaugeProps> = ({
  percentage,
  target,
  status,
  label = 'Current Attendance',
}) => {
  const hasValue = percentage !== null && Number.isFinite(percentage);
  const clamped = hasValue ? Math.max(0, Math.min(100, percentage)) : 0;
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    status === 'safe'
      ? '#059669'
      : status === 'warn'
      ? '#D97706'
      : status === 'danger'
      ? '#DC2626'
      : '#94A3B8';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <svg
        width="146"
        height="146"
        viewBox="0 0 146 146"
        role="img"
        aria-label={`${label}: ${hasValue ? `${clamped.toFixed(1)}%` : 'Invalid or awaiting input'}`}
      >
        <circle cx="73" cy="73" r={radius} fill="none" stroke="#E2ECE8" strokeWidth="14" />
        <circle
          cx="73"
          cy="73"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 73 73)"
          style={{ transition: 'stroke-dashoffset 0.25s ease, stroke 0.2s ease' }}
        />
        <text
          x="73"
          y="70"
          textAnchor="middle"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="26"
          fill={hasValue ? '#132A26' : '#64748B'}
        >
          {hasValue ? `${clamped.toFixed(1)}%` : '—'}
        </text>
        <text
          x="73"
          y="91"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="11"
          fill="#526964"
        >
          Target: {target}%
        </text>
      </svg>
    </div>
  );
};
