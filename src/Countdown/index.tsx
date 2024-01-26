import React, { useEffect, useRef, useState } from 'react';
import dayjs from 'dayjs';

export default () => {
  const [leftTime, setLeftTime] = useState<number>(10);
  const timer = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (timer.current) {
      clearInterval(timer.current);
    }
    timer.current = setInterval(() => {
      setLeftTime((curVal) => {
        if (curVal <= 0) {
          return 10;
        }
        return curVal - 1;
      })
    }, 1000);
    return () => {
      if (timer) {
        clearInterval(timer.current);
      }
    }
  }, []);
  return (
    <>
      <div>倒计时: {leftTime}</div>
      <div>当前时间 {dayjs().format('YYYY-MM-DD HH:mm:ss')}</div>
    </>
    
  )
}