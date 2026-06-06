"use client";

import { DayData, FR_DAYS_LONG, FR_MONTHS, getMissions } from "@/lib/data";
import RoutineMission from "./RoutineMission";
import CounterMission from "./CounterMission";
import SportMission from "./SportMission";

interface Props {
  dateKey: string;
  data: DayData;
  onChange: (data: DayData) => void;
}

export default function DayPanel({ dateKey, data, onChange }: Props) {
  const date = new Date(dateKey + "T12:00:00");
  const dayName = FR_DAYS_LONG[date.getDay()];
  const dateLabel = `${date.getDate()} ${FR_MONTHS[date.getMonth()]} ${date.getFullYear()}`;

  const missions = getMissions(date, data);
  const applicable = missions.filter(m => m.applicable);
  const doneCount  = applicable.filter(m => m.done).length;
  const total      = applicable.length;
  const allDone    = doneCount === total;

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
        <div>
          <div className="font-black text-base capitalize">{dayName}</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{dateLabel}</div>
        </div>
        <div
          className="text-xs font-bold px-3 py-1.5 rounded-full"
          style={{
            background: allDone ? "rgba(74,222,128,.12)" : "var(--card2)",
            color: allDone ? "var(--green)" : "var(--muted)",
          }}
        >
          {doneCount} / {total}
        </div>
      </div>

      {/* Missions */}
      <RoutineMission data={data} onChange={onChange} />

      <CounterMission
        id="water"
        icon="💧"
        name="Hydratation"
        value={data.water}
        goal={3000}
        goalLabel="Objectif : 3 L / jour"
        barColor="var(--blue)"
        displayValue={`${(data.water / 1000).toFixed(2).replace(".", ",")} <span style="font-size:1rem;color:var(--muted)">L</span>`}
        subLabel={data.water >= 3000 ? "✓ Objectif atteint !" : `${(data.water / 1000).toFixed(2).replace(".", ",")} L sur 3 L`}
        btns={[
          { label: "−500", delta: -500 },
          { label: "−250", delta: -250 },
          { label: "+250", delta: 250 },
          { label: "+500", delta: 500 },
          { label: "+1 L", delta: 1000 },
        ]}
        onChange={v => onChange({ ...data, water: v })}
      />

      <SportMission date={date} data={data} onChange={onChange} />

      <CounterMission
        id="steps"
        icon="👣"
        name="15 000 pas"
        value={data.steps}
        goal={15000}
        goalLabel="Objectif : 15 000 pas / jour"
        barColor="var(--green)"
        displayValue={`${data.steps.toLocaleString("fr-FR")} <span style="font-size:.9rem;color:var(--muted)">pas</span>`}
        subLabel={data.steps >= 15000 ? "✓ Objectif atteint !" : `${data.steps.toLocaleString("fr-FR")} pas sur 15 000`}
        btns={[
          { label: "−1k",  delta: -1000 },
          { label: "−500", delta: -500 },
          { label: "+500", delta: 500 },
          { label: "+1k",  delta: 1000 },
          { label: "+5k",  delta: 5000 },
        ]}
        onChange={v => onChange({ ...data, steps: v })}
      />

      <CounterMission
        id="cals"
        icon="🍽"
        name="2 700 kcal"
        value={data.cals}
        goal={2700}
        goalLabel="Objectif : 2 700 kcal / jour"
        barColor="var(--yellow)"
        displayValue={`${data.cals.toLocaleString("fr-FR")} <span style="font-size:.9rem;color:var(--muted)">kcal</span>`}
        subLabel={data.cals >= 2700 ? "✓ Objectif atteint !" : `${data.cals.toLocaleString("fr-FR")} kcal sur 2 700`}
        btns={[
          { label: "−200", delta: -200 },
          { label: "−100", delta: -100 },
          { label: "+100", delta: 100 },
          { label: "+200", delta: 200 },
          { label: "+500", delta: 500 },
        ]}
        onChange={v => onChange({ ...data, cals: v })}
      />
    </div>
  );
}
