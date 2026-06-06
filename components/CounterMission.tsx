"use client";

import { useState } from "react";
import { StatusCircle } from "./RoutineMission";

interface Btn { label: string; delta: number; }

interface Props {
  id: string;
  icon: string;
  name: string;
  value: number;
  goal: number;
  goalLabel: string;
  barColor: string;
  displayValue: string;
  subLabel: string;
  btns: Btn[];
  onChange: (newVal: number) => void;
}

export default function CounterMission({ id, icon, name, value, goal, goalLabel, barColor, displayValue, subLabel, btns, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const done = value >= goal;
  const partial = value > 0 && !done;
  const pct = Math.min((value / goal) * 100, 100);

  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <button
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
        style={{ background: "transparent" }}
        onClick={() => setOpen(o => !o)}
      >
        <StatusCircle done={done} partial={partial} label={`${Math.round(pct)}%`} />
        <div className="flex-1 min-w-0">
          <div className="font-bold text-sm">{icon} {name}</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{subLabel}</div>
        </div>
        <span className="text-xs transition-transform" style={{ color: "var(--muted)", transform: open ? "rotate(180deg)" : undefined }}>▼</span>
      </button>

      {open && (
        <div className="px-4 pb-4">
          {/* Big value */}
          <div className="text-center mb-3">
            <div
              className="text-3xl font-black leading-none"
              style={{ color: done ? "var(--green)" : "var(--text)" }}
              dangerouslySetInnerHTML={{ __html: displayValue }}
            />
            <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>{goalLabel}</div>
          </div>

          {/* Bar */}
          <div className="h-1.5 rounded-full overflow-hidden mb-4" style={{ background: "var(--border)" }}>
            <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: barColor }} />
          </div>

          {/* Buttons */}
          <div className="flex gap-1.5 justify-center flex-wrap">
            {btns.map(b => (
              <button
                key={b.label}
                onClick={() => onChange(Math.max(0, value + b.delta))}
                className="rounded-lg px-3 py-2 text-xs font-bold transition-colors"
                style={{
                  background: "var(--card2)",
                  border: `1px solid ${b.delta > 0 ? "rgba(124,106,247,.4)" : "var(--border)"}`,
                  color: b.delta > 0 ? "var(--accent)" : "var(--muted)",
                  minWidth: 44,
                }}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
