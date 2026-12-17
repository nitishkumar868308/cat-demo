
import { dispatchStorageChange } from "./storage-events";

export function getStorageItem<T>(
  key: string,
  fallback: T,
): T {
  if (typeof window === "undefined") return fallback;

  try {
    const storedValue = window.localStorage.getItem(key);

    if (storedValue === null) return fallback;

    return JSON.parse(storedValue) as T;
  } catch (error) {
    console.error(`CAT storage read error (${key}):`, error);
    return fallback;
  }
}

export function setStorageItem<T>(
  key: string,
  value: T,
): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    dispatchStorageChange(key);
    return true;
  } catch (error) {
    console.error(`CAT storage write error (${key}):`, error);
    return false;
  }
}

export function removeStorageItem(key: string): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.removeItem(key);
    dispatchStorageChange(key);
    return true;
  } catch (error) {
    console.error(`CAT storage remove error (${key}):`, error);
    return false;
  }
}

export function clearCatDemoStorage(): boolean {
  if (typeof window === "undefined") return false;

  const keys = [
    "cat_demo_session",
    "cat_students",
    "cat_staff",
    "cat_courses",
    "cat_departments",
    "cat_applications",
    "cat_attendance",
    "cat_assignments",
    "cat_timetable",
    "cat_fees",
    "cat_payments",
    "cat_announcements",
    "cat_demo_initialized",
    "cat_users",
  ];

  try {
    keys.forEach((key) => window.localStorage.removeItem(key));

    window.dispatchEvent(
      new CustomEvent("cat-storage-reset"),
    );

    keys.forEach(dispatchStorageChange);

    return true;
  } catch (error) {
    console.error("CAT storage reset error:", error);
    return false;
  }
}
