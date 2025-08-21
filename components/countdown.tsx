'use client';

import { useEffect, useState } from 'react';

type ITimeUnitOptions = 'days' | 'hours' | 'minutes' | 'seconds';

type ITimeUnit = Partial<Record<ITimeUnitOptions, string | number>>;

const Countdown = ({ targetDate }: { targetDate: Date | string }) => {
  const calculateTimeLeft = (): ITimeUnit => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft: ITimeUnit = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center items-center gap-3 md:gap-6">
      {timeUnits.map((unit) => (
        <div
          key={unit.label}
          className="w-24 h-24 md:h-28 flex flex-col items-center justify-center border border-white/20 rounded-md text-white"
        >
          <span className="text-3xl">
            {unit.value?.toString().padStart(2, '0')}
          </span>
          <span className="text-xs md:text-sm mt-1">{unit.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Countdown;
