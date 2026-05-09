import { useState, useCallback } from "react";

interface UseARTryOnReturn {
  isOpen: boolean;
  selectedShoeId: number;
  openAR: (shoeId?: number) => void;
  closeAR: () => void;
}

export function useARTryOn(): UseARTryOnReturn {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedShoeId, setSelectedShoeId] = useState(1);

  const openAR = useCallback((shoeId: number = 1) => {
    setSelectedShoeId(shoeId);
    setIsOpen(true);
  }, []);

  const closeAR = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    selectedShoeId,
    openAR,
    closeAR,
  };
}
