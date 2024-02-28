import dayjs from 'dayjs';
import React, { useEffect, useRef, useState } from 'react';
import { useLatest } from '../hooks/useLatest';

export default () => {
  const [leftTime, setLeftTime] = useState<number>(10);
  const timer = useRef<NodeJS.Timeout>();
  const time = useLatest(leftTime);
  useEffect(() => {
    if (timer.current) {
      clearInterval(timer.current);
    }
    timer.current = setInterval(() => {
      if (time.current <= 0) {
        setLeftTime(10);
      } else {
        setLeftTime(time.current - 1);
      }
    }, 1000);
    return () => {
      if (timer) {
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
