import { X } from 'lucide-react';
import React, { type ReactNode, useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useBodyScrollLock } from '../../hooks/use-body-scroll-lock';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';

interface ModalProps {
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  title,
  description,
  children,
  onClose,
  className,
}) => {
  const modalTitleId = useId();
  const descriptionId = useId();
  const containerRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(true);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    const modalContainer = containerRef.current;

    if (modalContainer && !modalContainer.contains(e.target as Node)) {
      onClose();
    }
  };

  const modalContent = (
    // biome-ignore lint/a11y/noStaticElementInteractions: <explanation>
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        className="absolute inset-0 bg-black/50 transition-opacity duration-200"
        aria-hidden="true"
      />

      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={modalTitleId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn(
          'relative w-full max-w-md max-h-[calc(100vh-2rem)] overflow-hidden',
          'bg-white rounded-lg shadow-xl',
          'transform transition-all duration-200',
          'focus:outline-none',
          'motion-reduce:transition-none',
          className,
        )}
      >
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex-1 min-w-0">
            <h2
              id={modalTitleId}
              data-modal-title
              tabIndex={-1}
              className="text-lg font-semibold text-gray-900 focus:outline-none"
            >
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="mt-1 text-sm text-gray-600">
                {description}
              </p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="ml-4 flex-shrink-0"
            aria-label="모달 닫기"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto max-h-[calc(100vh-8rem)]">
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
