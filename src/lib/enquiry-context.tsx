"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { EnquiryModal } from "@/components/enquiry-modal";
import { MobileEnquireBar } from "@/components/mobile-enquire-bar";

type EnquiryContextValue = {
  isOpen: boolean;
  resource?: string;
  resourceFile?: string;
  open: (resource?: string, resourceFile?: string) => void;
  close: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [resource, setResource] = useState<string | undefined>(undefined);
  const [resourceFile, setResourceFile] = useState<string | undefined>(undefined);

  const open = useCallback((nextResource?: string, nextResourceFile?: string) => {
    setResource(nextResource);
    setResourceFile(nextResourceFile);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, resource, resourceFile, open, close }),
    [isOpen, resource, resourceFile, open, close]
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal />
      <MobileEnquireBar />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return context;
}
