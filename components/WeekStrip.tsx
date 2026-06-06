"use client";

import { DayData, FR_DAYS_SHORT, FR_MONTHS, getMissions, getWeekDays, isSportDay, routineDoneCount, toKey } from "@/lib/data";

interface Props {
  store: Record<string, DayData>;
  selectedKey: string;
  onSelect: (key: string) => void;
}

function getDots(date: Date, data: DayData | undefined, isFuture: boolean) {
  const missions = getMissions(date, data ?? { routine: {}, water: 0, sport: false, steps: 0, cals: 0 });
  return missions.map(m => {
    if (!m.applicable) return "na";
    if (!data || isFuture) return "empty";
    if (m.done) return "ok";
    if (m.id === "routine" && data && routineDoneCount(data) > 0) return "mid";
    if (m.id === "water" && data && data.water > 0) return "mid";
    if (m.id === "steps" && data && data.steps > 0) return "mid";
    if (m.id === "cals"  && data && data.cals > 0)  return "mid";
    return "empty";
  });
}

const DOT_COLORS: Record<string, string> = {
  ok: "bg-[var(--green)]",
  mid: "bg-[var(--yellow)]",
  empty: "bg-[var(--border)]",
  na: "bg-[var(--border)] opacity-30",
};

export default function WeekStrip({ store, selectedKey, onSelect }: Props) {
  const days = getWeekDays();
  const todayKey = toKey(new Date());
  const monday = days[0];
  const sunday = days[6];
  const rangeLabel = `${monday.getDate()} ${FR_MONTHS[monday.getMonth()]} – ${sunday.getDate()} ${FR_MONTHS[sunday.getMonth()]} ${sunday.getFullYear()}`;

  return (
    <div>
      <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>{rangeLabel}</p>
      <div className="grid grid-cols-7 gap-1">
        {days.map(d => {
          const k = toKey(d);
          const now = new Date(); now.setHours(0, 0, 0, 0);
          const future = d > now;
          const isToday = k === todayKey;
          const isSelected = k === selectedKey;
          const data = store[k];
          const dots = getDots(d, data, future);

          return (
            <button
              key={k}
              onClick={() => onSelect(k)}
              className="rounded-xl py-2 px-0.5 text-center transition-all"
              style={{
                background: isToday ? "rgba(124,106,247,.1)" : "var(--card)",
                border: `1.5px solid ${isSelected ? "var(--accent)" : isToday ? "var(--accent)" : "var(--border)"}`,
                boxShadow: isSelected ? "0 0 0 2px rgba(124,106,247,.35)" : undefined,
                opacity: future ? 0.55 : 1,
              } as React.CSSProperties}
            >
              <div className="text-[10px] font-bold uppercase tracking-wide mb-0.5" style={{ color: "var(--muted)" }}>
                {FR_DAYS_SHORT[d.getDay()]}
              </div>
              <div className="text-base font-black mb-1">{d.getDate()}</div>
              <div className="flex justify-center gap-0.5 flex-wrap px-0.5">
                {dots.map((dot, i) => (
                  <div key={i} className={`w-1.5 h-1.5 rounded-full ${DOT_COLORS[dot]}`} />
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
