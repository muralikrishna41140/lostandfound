"use client";

import { useEffect, useRef, useState } from "react";
import { readStorage, writeStorage } from "@/lib/storage";

export function usePersistedState<T>(key: string, initialValue: T) {
  const initialValueRef = useRef(initialValue);
  const [value, setValue] = useState(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setValue(readStorage(key, initialValueRef.current));
    setHydrated(true);
  }, [key]);

  useEffect(() => {
    if (hydrated) writeStorage(key, value);
  }, [hydrated, key, value]);

  return [value, setValue, hydrated] as const;
}
