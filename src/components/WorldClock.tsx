"use client";

import { useSyncExternalStore } from "react";

type City = { name: string; country: string; timeZone: string };

const CITIES: City[] = [
  { name: "New York", country: "Estados Unidos", timeZone: "America/New_York" },
  { name: "París", country: "Francia", timeZone: "Europe/Paris" },
  { name: "Seúl", country: "Corea del Sur", timeZone: "Asia/Seoul" },
];

function parts(now: Date, timeZone: string) {
  const get = (opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("es", { timeZone, ...opts }).format(now);
  const hms = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  })
    .format(now)
    .split(":")
    .map(Number);
  const hour = Number(hms[0]);
  return {
    time: hms.map((n) => String(n).padStart(2, "0")).join(":"),
    hour,
    seconds: hms[2],
    minutes: hms[1],
    date: get({ weekday: "long", day: "numeric", month: "long" }),
    offset:
      new Intl.DateTimeFormat("es", { timeZone, timeZoneName: "shortOffset" })
        .formatToParts(now)
        .find((p) => p.type === "timeZoneName")?.value ?? "",
  };
}

function Analog({ hour, minutes, seconds }: { hour: number; minutes: number; seconds: number }) {
  const h = ((hour % 12) + minutes / 60) * 30;
  const m = (minutes + seconds / 60) * 6;
  const s = seconds * 6;
  const hand = (deg: number, len: number, w: number, cls: string) => (
    <line
      x1="50"
      y1="50"
      x2="50"
      y2={50 - len}
      strokeWidth={w}
      strokeLinecap="round"
      className={cls}
      transform={`rotate(${deg} 50 50)`}
    />
  );
  return (
    <svg viewBox="0 0 100 100" className="h-28 w-28" aria-hidden>
      <circle cx="50" cy="50" r="47" className="fill-none stroke-current opacity-30" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="7"
          x2="50"
          y2={i % 3 === 0 ? 14 : 11}
          strokeWidth={i % 3 === 0 ? 2.5 : 1.5}
          className="stroke-current opacity-60"
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
      {hand(h, 24, 3.5, "stroke-current")}
      {hand(m, 34, 2.5, "stroke-current")}
      {hand(s, 38, 1, "stroke-rose-500")}
      <circle cx="50" cy="50" r="2.5" className="fill-rose-500" />
    </svg>
  );
}

let tick = 0;
function subscribe(cb: () => void) {
  const id = setInterval(() => {
    tick = Date.now();
    cb();
  }, 1000);
  return () => clearInterval(id);
}
// En el cliente lee la hora actual; en el servidor devuelve 0 (sin hora) para evitar desajustes de hidratación.
const getSnapshot = () => (tick ||= Date.now());
const getServerSnapshot = () => 0;

export default function WorldClock() {
  const ts = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = ts ? new Date(ts) : null;

  return (
    <ul className="grid w-full max-w-5xl gap-6 sm:grid-cols-3">
      {CITIES.map((city) => {
        const p = now ? parts(now, city.timeZone) : null;
        const isDay = p ? p.hour >= 6 && p.hour < 20 : true;
        return (
          <li
            key={city.timeZone}
            className="flex flex-col items-center gap-4 rounded-3xl border border-foreground/10 bg-foreground/[0.04] p-8 text-center"
          >
            <div>
              <h2 className="text-2xl font-semibold">{city.name}</h2>
              <p className="text-sm opacity-60">{city.country}</p>
            </div>
            {p ? (
              <>
                <Analog hour={p.hour} minutes={p.minutes} seconds={p.seconds} />
                <p className="font-mono text-4xl tabular-nums tracking-tight" suppressHydrationWarning>
                  {p.time}
                </p>
                <p className="text-sm capitalize opacity-70">{p.date}</p>
                <p className="text-xs opacity-50">
                  {isDay ? "☀️ Día" : "🌙 Noche"} · {p.offset}
                </p>
              </>
            ) : (
              <div className="h-[212px]" aria-hidden />
            )}
          </li>
        );
      })}
    </ul>
  );
}
