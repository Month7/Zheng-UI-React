import dayjs from 'dayjs';
import React, { useEffect, useRef, useState } from 'react';

const INITIAL_SECONDS = 10;

const Countdown = () => {
  const [leftTime, setLeftTime] = useState<number>(INITIAL_SECONDS);
  const timer = useRef<ReturnType<typeof setInterval>>();
  useEffect(() => {
    timer.current = setInterval(() => {
      setLeftTime((prev) => (prev <= 1 ? INITIAL_SECONDS : prev - 1));
    }, 1000);
    return () => {
      if (timer.current) {
        clearInterval(timer.current);
      }
    };
  }, []);
  return (
    <>
      <div>倒计时: {leftTime}</div>
      <div>当前时间 {dayjs().format('YYYY-MM-DD HH:mm:ss')}</div>
    </>
  );
};

Countdown.displayName = 'Countdown';

export default Countdown;
