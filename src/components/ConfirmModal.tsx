interface ConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Modal konfirmasi sederhana untuk menggantikan window.confirm()
 * yang diblokir pada lingkungan preview iframe.
 */
export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-[400px] bg-white border border-[#ccc] shadow-lg p-6">
        <h3
          id="confirm-modal-title"
          className="text-[18px] font-semibold text-[#111111] mb-2"
        >
          {title}
        </h3>
        <p className="text-[14px] text-[#444444] mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-[14px] border border-[#ccc] bg-[#f1f1f1] hover:bg-[#e5e5e5] text-[#222222]"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-[14px] bg-[#f44336] hover:bg-[#d32f2f] text-white font-medium"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
