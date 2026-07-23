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
import {
  getCustomerSessionAction,
  setSavedPropertyAction,
} from "@/app/account/actions";
import { useDemo } from "@/components/demo-provider";

interface CustomerContextValue {
  saved: string[];
  hydrated: boolean;
  configured: boolean;
  authenticated: boolean;
  toggleSaved: (propertyId: string) => Promise<void>;
}

const CustomerContext = createContext<CustomerContextValue | null>(null);

export function CustomerProvider({
  children,
  supabaseConfigured,
}: {
  children: React.ReactNode;
  supabaseConfigured: boolean;
}) {
  const demo = useDemo();
  const [remoteSaved, setRemoteSaved] = useState<string[]>([]);
  const [sessionLoaded, setSessionLoaded] = useState(!supabaseConfigured);
  const [configured, setConfigured] = useState(supabaseConfigured);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    if (!supabaseConfigured) return;
    let active = true;
    getCustomerSessionAction()
      .then((session) => {
        if (!active) return;
        setConfigured(session.configured);
        setAuthenticated(session.authenticated);
        setRemoteSaved(session.savedPropertyIds);
      })
      .catch(() => {
        if (active) setConfigured(false);
      })
      .finally(() => {
        if (active) setSessionLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [supabaseConfigured]);

  const saved = configured ? remoteSaved : demo.saved;
  const hydrated = demo.hydrated && sessionLoaded;

  const toggleSaved = useCallback(
    async (propertyId: string) => {
      if (!sessionLoaded) return;
      if (!configured) {
        demo.toggleSaved(propertyId);
        return;
      }
      if (!authenticated) {
        toast.error("Sign in to save homes", {
          description: "Your shortlist is private to your Haven account.",
        });
        return;
      }

      const shouldSave = !remoteSaved.includes(propertyId);
      setRemoteSaved((current) =>
        shouldSave
          ? [...current, propertyId]
          : current.filter((item) => item !== propertyId),
      );
      const result = await setSavedPropertyAction(propertyId, shouldSave);
      if (!result.ok) {
        setRemoteSaved((current) =>
          shouldSave
            ? current.filter((item) => item !== propertyId)
            : [...current, propertyId],
        );
        toast.error(result.message);
        return;
      }
      toast.success(
        shouldSave ? "Saved to your Haven account" : "Removed from saved homes",
      );
    },
    [authenticated, configured, demo, remoteSaved, sessionLoaded],
  );

  const value = useMemo(
    () => ({
      saved,
      hydrated,
      configured,
      authenticated,
      toggleSaved,
    }),
    [saved, hydrated, configured, authenticated, toggleSaved],
  );

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomer() {
  const context = useContext(CustomerContext);
  if (!context)
    throw new Error("useCustomer must be used within CustomerProvider");
  return context;
}
