import { useRef } from 'react';
import { CloudUpload } from 'lucide-react';

export function Dropzone({ onFiles }: { onFiles: (files: File[]) => void }) {

  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onFiles(Array.from(e.dataTransfer.files));
      }}
      className="border-2 border-dashed border-outline-strong hover:border-primary bg-surface-variant rounded-lg p-8 flex flex-col items-center justify-center text-center gap-3 transition-colors duration-state-change">
      <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
        <CloudUpload className="w-6 h-6" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-title text-title-md text-on-surface">Drop files here to upload</p>
        <p className="font-body text-body-sm text-on-surface-variant">
          Supported formats: PDF, PNG, JPG, FIG, XLSX, PPTX, MP4 (max 2 GB)
        </p>
      </div>
      {/* File input */}
      <input ref={inputRef} type="file" multiple hidden
        accept=".pdf,.png,.jpg,.jpeg,.fig,.xlsx,.pptx,.mp4,.mkv"
        onChange={(e) => {
          onFiles(Array.from(e.target.files ?? []));
          e.target.value = '';
        }} />
      <button type="button" onClick={() => inputRef.current?.click()}
        className="cursor-pointer mt-1 px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-lg transition-colors duration-state-change">
        Browse files
      </button>
    </div>
  );
}