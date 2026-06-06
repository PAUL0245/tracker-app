"use client";

import { DayData, isSportDay } from "@/lib/data";
import { StatusCircle } from "./RoutineMission";

interface Props {
  date: Date;
  data: DayData;
  onChange: (data: DayData) => void;
}

const DAY_NAMES: Record<number, string> = { 2: "Mardi", 3: "Mercredi", 5: "Vendredi", 6: "Samedi" };

export default function SportMission({ date, data, onChange }: Props) {
  const isSport = isSportDay(date);

  function toggle() {
    onChange({ ...data, sport: !data.sport });
  }

  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="flex items-center gap-3 px-4 py-3.5">
        {isSport
          ? <StatusCircle done={data.sport} partial={false} />
          : <div className="w-7 h-7 rounded-full flex-shrink-0" style={{ background: "var(--border)", opacity: 0.4 }} />
        }
        <div className="flex-1 min-w-0">
          <div className="font-bold text-sm">🏋️ Séance muscu</div>
          <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
            {isSport
              ? (data.sport ? "Séance validée ✓" : `Séance prévue — ${DAY_NAMES[date.getDay()]}`)
              : "Pas de séance aujourd'hui"}
          </div>
        </div>
      </div>

      <div className="px-4 pb-4">
        {isSport ? (
          <button
            onClick={toggle}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all"
            style={{
              background: data.sport ? "rgba(74,222,128,.08)" : "var(--card2)",
              border: `1.5px solid ${data.sport ? "var(--green)" : "var(--border)"}`,
            }}
          >
            <span className="text-sm font-semibold">{data.sport ? "✓ Séance faite !" : "Marquer comme faite"}</span>
            <div
              className="relative flex-shrink-0"
              style={{ width: 50, height: 27, borderRadius: 50, background: data.sport ? "var(--green)" : "var(--border)", transition: "background .2s" }}
            >
              <div
                className="absolute top-[3.5px] rounded-full"
                style={{ width: 20, height: 20, background: "#fff", left: data.sport ? "calc(100% - 23.5px)" : "3.5px", transition: "left .2s" }}
              />
            </div>
          </button>
        ) : (
          <div className="text-sm text-center py-3 rounded-xl" style={{ background: "var(--card2)", color: "var(--muted)" }}>
            😴 Repos / Récupération
          </div>
        )}
      </div>
    </div>
  );
}
