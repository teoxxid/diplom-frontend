import { useEffect, useState } from 'react';

function localNorilskTime(): string {
  return new Intl.DateTimeFormat('ru-RU', {
    timeZone: 'Asia/Krasnoyarsk',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date());
}

export function Header() {
  const [time, setTime] = useState(localNorilskTime);

  useEffect(() => {
    const intervalId = window.setInterval(() => setTime(localNorilskTime()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <header className="header">
      <div className="brand">
        <a className="brand-logo" href="#home" aria-label="НТЭК — на главную">НТЭК</a>
        <div className="brand-text">
          <h1>Энергосистема АО «НТЭК»</h1>
          <span>Информационная система СДТУ</span>
        </div>
      </div>
      <div className="header-right">
        <div className="clock">{time} (Норильск)</div>
      </div>
    </header>
  );
}
