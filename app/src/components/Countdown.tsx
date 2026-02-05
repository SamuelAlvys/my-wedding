import React from 'react';
import { useCountdown } from './useCountdown';

interface CountdownProps {
  targetDate: Date | string;
  onComplete?: () => void;
  className?: string;
  labels?: {
    days?: string;
    hours?: string;
    minutes?: string;
    seconds?: string;
    expired?: string;
  };
}

export const Countdown: React.FC<CountdownProps> = ({
  targetDate,
  onComplete,
  className = '',
  labels = {
    days: 'Dias',
    hours: 'Horas',
    minutes: 'Minutos',
    seconds: 'Segundos',
    expired: 'Tempo Expirado!',
  },
}) => {
  const { timeLeft } = useCountdown({ targetDate, onComplete });

  if (timeLeft.isExpired) {
    return (
      <div className={`countdown-expired ${className}`}>
        <p className="text-2xl font-bold">{labels.expired}</p>
      </div>
    );
  }

  return (
    <div className={`countdown-container ${className}`}>
      <div className="flex gap-2 justify-center items-top">
        <TimeUnit value={timeLeft.days} label={labels.days} />
        <Separator />

        <TimeUnit value={timeLeft.hours} label={labels.hours} />
        <Separator />
        <TimeUnit value={timeLeft.minutes} label={labels.minutes} />
        <Separator />
        <TimeUnit value={timeLeft.seconds} label={labels.seconds} />
      </div>
    </div>
  );
};

interface TimeUnitProps {
  value: number;
  label?: string;
}

const TimeUnit: React.FC<TimeUnitProps> = ({ value, label }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-gray-800 text-white rounded-lg p-2 min-w-[30px] text-center">
        <span className="text-sm font-bold">{String(value).padStart(2, '0')}</span>
      </div>
      {label && (
        <span className="text-sm text-gray-600 mt-2 font-medium">{label}</span>
      )}
    </div>
  );
};

const Separator: React.FC = () => {
  return (
    <span className="mt-2 text-lg font-bold text-gray-400 animate-pulse">:</span>
  );
};

export default Countdown;
