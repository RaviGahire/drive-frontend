interface Props {
  onCancel: () => void;
  onDone: () => void;
}

export function ModalFooter({ onCancel, onDone }: Props) {

  return (
    <footer className="flex items-center justify-end gap-3 pt-2 border-t border-outline">
      {/* Cancel Btn */}
      <button type="button" onClick={onCancel}
        className="cursor-pointer px-4 py-2 rounded bg-surface border border-outline text-on-surface hover:bg-surface-variant font-label text-label-lg">
        Cancel upload
      </button>
      {/* Done Btn */}
      <button type="button" onClick={onDone}
        className="cursor-pointer px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg">
        Done
      </button>
    </footer>
  );
}