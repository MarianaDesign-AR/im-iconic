import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: string;
}

export function Modal({ open, onClose, title, children, maxWidth = 'max-w-lg' }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-mauve-700/30 backdrop-blur-sm animate-fadeUp"
        onClick={onClose}
      />
      <div
        className={`relative card w-full ${maxWidth} max-h-[92vh] overflow-y-auto rounded-b-none sm:rounded-3xl rounded-t-3xl p-6 animate-fadeUp`}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-2xl text-mauve-700">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-mauve-400 hover:bg-mauve-100 transition"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
