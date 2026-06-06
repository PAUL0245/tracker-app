import { DayData, emptyDay } from "./data";

const STORE_KEY = "tracker_week_v1";

export function loadStore(): Record<string, DayData> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function saveStore(data: Record<string, DayData>): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

export function getDayData(key: string): DayData {
  return loadStore()[key] ?? emptyDay();
}

export function setDayData(key: string, data: DayData): void {
  const store = loadStore();
  store[key] = data;
  saveStore(store);
}
