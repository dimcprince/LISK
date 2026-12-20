import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { CurrencyCode, DesignDraft, MeasurementProfile, Order } from '../types';

interface AppContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  drafts: DesignDraft[];
  saveDraft: (d: DesignDraft) => void;
  activeDesign: DesignDraft | null;
  setActiveDesign: (d: DesignDraft | null) => void;
  activeMeasurements: MeasurementProfile | null;
  setActiveMeasurements: (m: MeasurementProfile | null) => void;
  orders: Order[];
  addOrder: (o: Order) => void;
  advanceStage: (id: string) => void;
  setFitStatus: (id: string, status: Order['fitStatus']) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = usePersistentState<CurrencyCode>('lisk.currency', 'NGN');
  const [drafts, setDrafts] = usePersistentState<DesignDraft[]>('lisk.drafts', []);
  const [orders, setOrders] = usePersistentState<Order[]>('lisk.orders', []);
  const [activeDesign, setActiveDesign] = useState<DesignDraft | null>(null);
  const [activeMeasurements, setActiveMeasurements] = useState<MeasurementProfile | null>(null);

  const saveDraft = (d: DesignDraft) => setDrafts((prev) => [d, ...prev].slice(0, 20));
  const addOrder = (o: Order) => setOrders((prev) => [o, ...prev]);
  const advanceStage = (id: string) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, stage: Math.min(o.stage + 1, 4) } : o)));
  const setFitStatus = (id: string, status: Order['fitStatus']) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, fitStatus: status } : o)));

  return (
    <AppContext.Provider
      value={{
        currency,
        setCurrency,
        drafts,
        saveDraft,
        activeDesign,
        setActiveDesign,
        activeMeasurements,
        setActiveMeasurements,
        orders,
        addOrder,
        advanceStage,
        setFitStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
