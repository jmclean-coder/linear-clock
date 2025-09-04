import { useState, useEffect } from 'react';
import './LinearClock.css';

const LinearClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calculate progress percentage for hours, minutes, seconds
  const totalSeconds = (time.getHours() * 3600) + (time.getMinutes() * 60) + time.getSeconds();
  const hoursPercentage = (totalSeconds / (24 * 3600)) * 100;
  const minutesPercentage = (totalSeconds / 3600) * 100;
  const secondsPercentage = (totalSeconds / 60) * 100;

  return (
    <div className="linear-clock">

    </div>
  );
};

export default LinearClock;
