"use client";

import { useState, useSyncExternalStore } from "react";

const CITIES = [
  { name: "Nueva York", country: "Estados Unidos", timeZone: "America/New_York" },
  { name: "París", country: "Francia", timeZone: "Europe/Paris" },
  { name: "Seúl", country: "Corea del Sur", timeZone: "Asia/Seoul" },
].map((city) => ({
  ...city,
  clock: new Intl.DateTimeFormat("en-GB", {
    timeZone: city.timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }),
  date: new Intl.DateTimeFormat("es", {
    timeZone: city.timeZone, day: "2-digit", month: "short", year: "numeric",
  }),
  offset: new Intl.DateTimeFormat("en", { timeZone: city.timeZone, timeZoneName: "shortOffset" }),
}));

function DayIcon({ day }: { day: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className="day-icon" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {day ? <>
        <circle cx="16" cy="16" r="6" fill="currentColor" stroke="none" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d="M16 2v4" strokeLinecap="round" transform={`rotate(${i * 45} 16 16)`} />)}
      </> : <path d="M25 22A12 12 0 0 1 12 3a12 12 0 1 0 13 19Z" fill="currentColor" stroke="none" />}
    </svg>
  );
}

function Analog({ hour, minute, second }: { hour: number; minute: number; second: number }) {
  const hand = (angle: number, length: number, width: number, accent = false) => (
    <line x1="100" y1="100" x2="100" y2={100 - length} stroke={accent ? "var(--gold)" : "var(--foreground)"}
      strokeWidth={width} strokeLinecap="round" transform={`rotate(${angle} 100 100)`} />
  );
  return (
    <svg viewBox="0 0 200 200" className="analog-clock" aria-hidden="true">
      <circle cx="100" cy="100" r="97" fill="none" stroke="var(--gold)" strokeWidth="1" />
      {Array.from({ length: 60 }, (_, i) => (
        <line key={i} x1="100" y1="9" x2="100" y2={i % 5 === 0 ? 18 : 13}
          stroke="var(--gold)" strokeWidth={i % 5 === 0 ? 1.5 : 0.7} opacity={i % 5 === 0 ? 1 : 0.65}
          transform={`rotate(${i * 6} 100 100)`} />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i + 1) * Math.PI / 6;
        return <text key={i} x={(100 + 72 * Math.sin(angle)).toFixed(3)} y={(100 - 72 * Math.cos(angle)).toFixed(3)} dy=".35em" textAnchor="middle">{i + 1}</text>;
      })}
      {hand(((hour % 12) + minute / 60) * 30, 47, 4.5)}
      {hand((minute + second / 60) * 6, 68, 3)}
      {hand(second * 6, 80, 1.3, true)}
      <circle cx="100" cy="100" r="4.5" fill="var(--background)" stroke="var(--gold)" strokeWidth="2" />
    </svg>
  );
}

let tick = 0;
function subscribe(onChange: () => void) {
  const update = () => { tick = Date.now(); onChange(); };
  const timer = window.setInterval(update, 1000);
  window.addEventListener("focus", update);
  document.addEventListener("visibilitychange", update);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", update);
    document.removeEventListener("visibilitychange", update);
  };
}
const getSnapshot = () => (tick ||= Date.now());
const getServerSnapshot = () => 0;
const pad = (value: number) => String(value).padStart(2, "0");

export default function WorldClock() {
  const timestamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [format, setFormat] = useState<12 | 24>(24);
  const now = timestamp ? new Date(timestamp) : null;

  return <section aria-label="Hora mundial">
    <div className="clock-toolbar">
      <span className="live-status"><span className="live-dot" />{now ? "En vivo" : "Sincronizando"}</span>
      <div className="format-control" role="group" aria-label="Formato de hora">
        {([12, 24] as const).map((value) => <button key={value} type="button" aria-pressed={format === value}
          onClick={() => setFormat(value)}>{value} h</button>)}
      </div>
    </div>
    <ul className="city-grid">
      {CITIES.map((city) => {
        const [hour, minute, second] = now ? city.clock.format(now).split(":").map(Number) : [0, 0, 0];
        const day = hour >= 6 && hour < 20;
        const offset = now ? city.offset.formatToParts(now).find((part) => part.type === "timeZoneName")?.value.replace("GMT", "UTC").replace("-", "−") : "UTC";
        return <li className="city-card" key={city.timeZone}>
          <div className="city-heading">
            <DayIcon day={now ? day : true} />
            <div><h2>{city.name}</h2><p>{city.country}</p></div>
          </div>
          <span className="utc-offset">{now ? offset : "UTC —"}</span>
          <div className="digital-block">
            <time className="digital-time" dateTime={now?.toISOString()} aria-label={now ? `${city.name}: ${city.clock.format(now)}` : `Cargando hora de ${city.name}`}>
              {now ? `${pad(format === 12 ? hour % 12 || 12 : hour)}:${pad(minute)}` : "--:--"}<span className="seconds">:{now ? pad(second) : "--"}</span>
            </time>
            <span className="period">{format === 12 && now ? (hour < 12 ? "a. m." : "p. m.") : "\u00a0"}</span>
            <p className="city-date">{now ? city.date.format(now).replaceAll(".", "") : "Cargando fecha"}</p>
          </div>
          <div className={`analog-wrap${now ? "" : " is-loading"}`}>
            <Analog hour={hour} minute={minute} second={second} />
          </div>
        </li>;
      })}
    </ul>
  </section>;
}
