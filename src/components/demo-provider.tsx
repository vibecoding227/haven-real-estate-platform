"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";

const STORAGE_KEY = "haven:demo:v1";
const MAX_COMPARE = 3;

interface DemoState {
  saved: string[];
  compared: string[];
  recent: string[];
  viewings: { id: string; propertyId: string; date: string; status: string }[];
  listingStatuses: Record<string, string>;
  localListings: {
    id: string;
    title: string;
    city: string;
    price: number;
    status: string;
  }[];
  notifications: boolean;
}

const initialState: DemoState = {
  saved: [],
  compared: [],
  recent: [],
  viewings: [],
  listingStatuses: {},
  localListings: [],
  notifications: true,
};

interface DemoContextValue extends DemoState {
  hydrated: boolean;
  toggleSaved: (id: string) => void;
  toggleCompared: (id: string) => boolean;
  addRecent: (id: string) => void;
  addViewing: (propertyId: string, date: string) => void;
  setListingStatus: (id: string, status: string) => void;
  addListing: (listing: Omit<DemoState["localListings"][number], "id">) => void;
  setNotifications: (value: boolean) => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      // External browser state is intentionally loaded once after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (stored) setState({ ...initialState, ...JSON.parse(stored) });
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated)
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  const toggleSaved = useCallback((id: string) => {
    setState((current) => {
      const exists = current.saved.includes(id);
      toast.success(
        exists ? "Removed from saved homes" : "Saved to your Haven account",
      );
      return {
        ...current,
        saved: exists
          ? current.saved.filter((item) => item !== id)
          : [...current.saved, id],
      };
    });
  }, []);

  const toggleCompared = useCallback((id: string) => {
    let accepted = true;
    setState((current) => {
      if (current.compared.includes(id)) {
        toast.success("Removed from comparison");
        return {
          ...current,
          compared: current.compared.filter((item) => item !== id),
        };
      }
      if (current.compared.length >= MAX_COMPARE) {
        accepted = false;
        toast.error("Compare up to three homes", {
          description: "Remove a property before adding another.",
        });
        return current;
      }
      toast.success("Added to comparison");
      return { ...current, compared: [...current.compared, id] };
    });
    return accepted;
  }, []);

  const addRecent = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      recent: [id, ...current.recent.filter((item) => item !== id)].slice(0, 6),
    }));
  }, []);

  const addViewing = useCallback((propertyId: string, date: string) => {
    setState((current) => ({
      ...current,
      viewings: [
        ...current.viewings,
        {
          id: `viewing-${Date.now()}`,
          propertyId,
          date,
          status: "Requested",
        },
      ],
    }));
  }, []);

  const setListingStatus = useCallback((id: string, status: string) => {
    setState((current) => ({
      ...current,
      listingStatuses: { ...current.listingStatuses, [id]: status },
    }));
    toast.success(`Listing marked ${status.toLowerCase()}`);
  }, []);

  const addListing = useCallback(
    (listing: Omit<DemoState["localListings"][number], "id">) => {
      setState((current) => ({
        ...current,
        localListings: [
          ...current.localListings,
          { ...listing, id: `local-${Date.now()}` },
        ],
      }));
      toast.success("Demo listing created");
    },
    [],
  );

  const setNotifications = useCallback((value: boolean) => {
    setState((current) => ({ ...current, notifications: value }));
  }, []);

  const resetDemo = useCallback(() => {
    setState(initialState);
    window.localStorage.removeItem(STORAGE_KEY);
    toast.success("Demo data reset");
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      hydrated,
      toggleSaved,
      toggleCompared,
      addRecent,
      addViewing,
      setListingStatus,
      addListing,
      setNotifications,
      resetDemo,
    }),
    [
      state,
      hydrated,
      toggleSaved,
      toggleCompared,
      addRecent,
      addViewing,
      setListingStatus,
      addListing,
      setNotifications,
      resetDemo,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo must be used within DemoProvider");
  return context;
}
