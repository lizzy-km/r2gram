
'use client';

import { useMemo, useRef } from 'react';

/**
 * A hook that memoizes a value but specifically handles the case where the factory
 * might return a new instance of a Firebase reference/query on every call.
 * It uses a deep comparison or identity check to stabilize the reference.
 */
export function useMemoFirebase<T>(factory: () => T, deps: any[]): T {
  const ref = useRef<T | undefined>(undefined);
  const prevDeps = useRef<any[]>([]);

  const changed = deps.some((dep, i) => dep !== prevDeps.current[i]);

  if (changed || ref.current === undefined) {
    ref.current = factory();
    prevDeps.current = deps;
  }

  return ref.current;
}
