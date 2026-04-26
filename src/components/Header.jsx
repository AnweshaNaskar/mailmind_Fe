import { useEffect, useState } from "react";

export default function Header() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="header">
      <div className="header-left">
        <div className="logo">
          Mail<span>Intel</span>
        </div>
        <div className="header-meta">DASHBOARD v1.0</div>
      </div>

      <div className="header-time">
        <span className="status-dot"></span>
        {time}
      </div>
    </div>
  );
}