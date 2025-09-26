import React, { useState, useEffect } from 'react';

const DateDisplay: React.FC = () => {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    // Update the date and time every minute
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 60000); // 60000ms = 1 minute

    // Cleanup timer on component unmount
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <div className="date-display">
      <p className="date-text">Today is {formatDate(currentDateTime)}</p>
    </div>
  );
};

export default DateDisplay;
