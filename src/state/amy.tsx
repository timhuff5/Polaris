import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export const AUTONOMY_MODES = ['Recommend only', 'Approve each action', 'Routine actions under rules'] as const;
export type Autonomy = (typeof AUTONOMY_MODES)[number];

/** 0 = recommend only, 1 = approve each action, 2 = routine actions under rules. */
export const autonomyLevel = (a: Autonomy) => AUTONOMY_MODES.indexOf(a);

type AmyState = {
  autonomy: Autonomy;
  setAutonomy: (a: Autonomy) => void;
  /** Whether option A for PLR-48213 has been signed. Shared by Decision and the Emergency companion. */
  decisionApproved: boolean;
  setDecisionApproved: (v: boolean) => void;
};

const AmyContext = createContext<AmyState | null>(null);

export function AmyProvider({ children }: { children: ReactNode }) {
  const [autonomy, setAutonomy] = useState<Autonomy>('Routine actions under rules');
  const [decisionApproved, setDecisionApproved] = useState(false);
  return (
    <AmyContext.Provider value={{ autonomy, setAutonomy, decisionApproved, setDecisionApproved }}>
      {children}
    </AmyContext.Provider>
  );
}

export function useAmy() {
  const ctx = useContext(AmyContext);
  if (!ctx) throw new Error('useAmy must be used inside <AmyProvider>');
  return ctx;
}

/** Counts down once a second from `start` seconds. Returns seconds left and a reset function. */
export function useCountdown(start: number) {
  const [secs, setSecs] = useState(start);
  useEffect(() => {
    const t = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  return [secs, () => setSecs(start)] as const;
}

export const formatClock = (sc: number) => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${Math.floor(sc / 3600)}:${pad(Math.floor((sc % 3600) / 60))}:${pad(sc % 60)}`;
};
