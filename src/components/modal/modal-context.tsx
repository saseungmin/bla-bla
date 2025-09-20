import React, {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useState,
} from 'react';
import type { ModalContextValue, ModalOptions, ModalState } from './types';

const ModalContext = createContext<ModalContextValue | null>(null);

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [state, setState] = useState<ModalState>({
    isOpen: false,
  });
  const [modalContent, setModalContent] = useState<ReactNode>(null);

  const openModal = useCallback(
    <T,>(options: ModalOptions, content: ReactNode): Promise<T> => {
      return new Promise((resolve) => {
        setState({
          isOpen: true,
          options,
          resolver: resolve,
        });
        setModalContent(content);
      });
    },
    [],
  );

  const closeModal = useCallback(<T,>(value?: T) => {
    setState((prev) => {
      if (prev.resolver) {
        prev.resolver(value ?? null);
      }
      return {
        isOpen: false,
        options: undefined,
        resolver: undefined,
      };
    });
    setModalContent(null);
  }, []);

  const contextValue: ModalContextValue = {
    openModal,
    closeModal,
    state,
  };

  return (
    <ModalContext.Provider value={contextValue}>
      {children}
      {state.isOpen && modalContent}
    </ModalContext.Provider>
  );
};
