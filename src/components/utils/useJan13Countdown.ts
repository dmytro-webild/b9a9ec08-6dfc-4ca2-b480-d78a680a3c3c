import { useEffect, useState } from "react";

function calcCountdown() {
  const target = new Date("2027-01-13T00:00:00").getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const p = (n: number) => String(n).padStart(2, "0");
  return `${days}d ${p(hours)}h ${p(minutes)}m ${p(seconds)}s`;
}

export function useJan13Countdown() {
  const [formatted, setFormatted] = useState(calcCountdown);

  useEffect(() => {
    const update = () => {
      setFormatted(calcCountdown());
    };

    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return formatted;
}
