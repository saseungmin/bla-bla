export interface ModalOptions {
  title: string;
  description?: string;
}

export interface ModalState {
  isOpen: boolean;
  options?: ModalOptions;
  resolver?: (value: any) => void;
}

export interface ModalContextValue {
  openModal: <T>(options: ModalOptions, content: React.ReactNode) => Promise<T>;
  closeModal: <T>(value?: T) => void;
  state: ModalState;
}
