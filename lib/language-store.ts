import { LANGUAGES, type Language } from "@/data/translations";

/**
 * Tiny external store for the language preference.
 *
 * localStorage is an external system, so it is read through
 * `useSyncExternalStore` rather than synced into state from an effect. That
 * keeps the server snapshot ("en") and the first client render in agreement —
 * no hydration mismatch — while still applying the stored preference
 * immediately afterwards, and it syncs across browser tabs for free.
 */

const STORAGE_KEY = "srrst-language";

const listeners = new Set<() => void>();
let cached: Language | null = null;

function isLanguage(value: string | null): value is Language {
  return value !== null && (LANGUAGES as readonly string[]).includes(value);
}

function read(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : "en";
  } catch {
    // Private browsing or storage disabled — fall back to English.
    return "en";
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cached = null;
      emit();
    }
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Must return a stable reference between renders, hence the cache. */
export function getSnapshot(): Language {
  cached ??= read();
  return cached;
}

export function getServerSnapshot(): Language {
  return "en";
}

export function writeLanguage(next: Language): void {
  cached = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Preference simply won't persist.
  }
  emit();
}
