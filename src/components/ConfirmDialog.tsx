interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  danger = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-mauve-700/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative card max-w-sm w-full p-6 animate-fadeUp text-center">
        <h3 className="font-display text-2xl text-mauve-700 mb-2">{title}</h3>
        <p className="text-mauve-500 text-sm mb-6">{message}</p>
        <div className="flex gap-3 justify-center">
          <button className="btn-ghost" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button
            className={danger ? 'btn-primary !from-rose-400 !to-rose-500' : 'btn-primary'}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
