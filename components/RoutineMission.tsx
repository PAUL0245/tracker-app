"use client";

import { useState } from "react";
import { DayData, ROUTINE_STEPS, RoutineStepId, isRoutineDone, routineDoneCount } from "@/lib/data";

interface Props {
  data: DayData;
  onChange: (data: DayData) => void;
}

export default function RoutineMission({ data, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const done  = isRoutineDone(data);
  const count = routineDoneCount(data);
  const total = ROUTINE_STEPS.length;
  const pct   = Math.round((count / total) * 100);

  function toggle(id: RoutineStepId) {
    onChange({ ...data, routine: { ...data.routine, [id]: !data.routine[id] } });
  }

  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      {/* Header */}
      <button
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors"
        style={{ background: "transparent" }}
        onClick={() => setOpen(o => !o)}
      >
        <StatusCircle done={done} partial={count > 0 && !done} label={`${count}/${total}`} />
        <div className="flex-1 min-w-0">
          <div className="font-bold text-sm">🌅 Routine matinale</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
            {done ? "Complète ✓" : count > 0 ? `${count} / ${total} étapes` : "7 étapes — cliquer pour dérouler"}
          </div>
        </div>
        <span className="text-xs transition-transform" style={{ color: "var(--muted)", transform: open ? "rotate(180deg)" : undefined }}>▼</span>
      </button>

      {/* Body */}
      {open && (
        <div className="px-4 pb-4">
          {/* Progress bar */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
              <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: "var(--accent)" }} />
            </div>
            <span className="text-xs whitespace-nowrap" style={{ color: "var(--muted)" }}>{count} / {total}</span>
          </div>

          {ROUTINE_STEPS.map(s => {
            const isDone = !!data.routine[s.id];
            return (
              <button
                key={s.id}
                className="w-full flex items-start gap-2.5 py-2.5 text-left"
                style={{ borderBottom: "1px solid rgba(255,255,255,.04)" }}
                onClick={() => toggle(s.id)}
              >
                <div
                  className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold transition-all"
                  style={{
                    border: `2px solid ${isDone ? "var(--green)" : "var(--border)"}`,
                    background: isDone ? "var(--green)" : "transparent",
                    color: isDone ? "#fff" : "transparent",
                  }}
                >✓</div>
                <div>
                  <div className="text-sm">{s.icon} {s.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{s.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function StatusCircle({ done, partial, label }: { done: boolean; partial: boolean; label?: string }) {
  return (
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all"
      style={{
        border: `2px solid ${done ? "var(--green)" : partial ? "var(--yellow)" : "var(--border)"}`,
        background: done ? "var(--green)" : "transparent",
        color: done ? "#fff" : partial ? "var(--yellow)" : "transparent",
        fontSize: partial ? "10px" : undefined,
      }}
    >
      {done ? "✓" : partial ? label : ""}
    </div>
  );
}
