import { X } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export function ModalHeader({ onClose }: Props) {
  return (
    <header className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 id="upload-modal-title" className="font-headline text-headline-md text-on-surface">
          Upload your files
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant">
          Drag and drop your files here or browse from your device.
        </p>
      </div>
      {/* Close Btn */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close upload modal"
        className="cursor-pointer w-8 h-8 rounded inline-flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </header>
  );
}