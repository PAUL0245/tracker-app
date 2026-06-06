"use client";

import { useEffect, useState, useCallback } from "react";
import { DayData, calcStreak, toKey } from "@/lib/data";
import { getDayData, loadStore, setDayData } from "@/lib/store";
import WeekStrip from "@/components/WeekStrip";
import DayPanel from "@/components/DayPanel";

export default function Home() {
  const [store, setStore] = useState<Record<string, DayData>>({});
  const [selectedKey, setSelected] = useState<string>(() => toKey(new Date()));
  const [dayData, setDayDataState] = useState<DayData>({ routine: {}, water: 0, sport: false, steps: 0, cals: 0 });

  useEffect(() => {
    const s = loadStore();
    setStore(s);
    setDayDataState(getDayData(selectedKey));
  }, []);

  const handleDayChange = useCallback((data: DayData) => {
    setDayData(selectedKey, data);
    setDayDataState(data);
    setStore(loadStore());
  }, [selectedKey]);

  const handleSelect = useCallback((key: string) => {
    setSelected(key);
    setDayDataState(getDayData(key));
  }, []);

  const streak = calcStreak(store);

  return (
    <main className="max-w-lg mx-auto px-4 py-5 pb-10">
      <div className="flex justify-between items-start mb-5">
        <h1 className="text-xl font-black">Ma semaine 💪</h1>
        <div className="text-right">
          <div className="text-3xl font-black leading-none" style={{ color: "var(--yellow)" }}>{streak}</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>jours 🔥</div>
        </div>
      </div>

      <div className="mb-5">
        <WeekStrip store={store} selectedKey={selectedKey} onSelect={handleSelect} />
      </div>

      <DayPanel dateKey={selectedKey} data={dayData} onChange={handleDayChange} />
    </main>
  );
}
