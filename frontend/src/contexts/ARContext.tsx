import { createContext, useContext, ReactNode } from "react";
import { useARTryOn } from "@/hooks/use-ar-tryon";

interface ARContextType {
  isOpen: boolean;
  selectedShoeId: number;
  openAR: (shoeId?: number) => void;
  closeAR: () => void;
}

const ARContext = createContext<ARContextType | undefined>(undefined);

export function ARProvider({ children }: { children: ReactNode }) {
  const arState = useARTryOn();

  return (
    <ARContext.Provider value={arState}>
      {children}
    </ARContext.Provider>
  );
}

export function useAR() {
  const context = useContext(ARContext);
  if (context === undefined) {
    throw new Error("useAR must be used within an ARProvider");
  }
  return context;
}
