import { useState } from 'react';
import { ModalHeader } from './components/ModalHeader';
import { Dropzone } from './components/Dropzone';
import { UploadQueue } from './components/UploadQueue';
import { ModalFooter } from './components/ModalFooter';
import type { UploadFile } from './types/upload.types';

// Sample data from your HTML. Replace with [] once uploads are connected.
const sampleFiles: UploadFile[] = [
  {
    id: '1',
    name: 'Website-Design-v2.fig',
    status: 'uploading',
    detail: '19.4 MB of 28.6 MB · 68%',
    progress: 68,
  },
  {
    id: '2',
    name: 'Project-Documentation.pdf',
    status: 'success',
    detail: '4.2 MB · Upload complete',
  },
  {
    id: '3',
    name: 'Raw-Footage-Export.mov',
    status: 'error',
    detail: '2.4 GB · Exceeds 2 GB file limit',
  },
];

export function UploadModal({ onClose }: { onClose: () => void }) {
  
  const [files, setFiles] = useState<UploadFile[]>(sampleFiles);

  const addFiles = (selected: File[]) => {
    // send each file to your upload API here

    setFiles((current) => [
      ...current,
      ...selected.map((f): UploadFile => ({
        id: crypto.randomUUID(),
        name: f.name,
        status: 'uploading',
        detail: `${(f.size / 1024 / 1024).toFixed(1)} MB`,
        progress: 0,
      })),
    ]);
  };

  const cancelFile = (id: string) =>
    setFiles((current) => current.filter((f) => f.id !== id));

  const retryFile = (id: string) => console.log('retry', id);

  const setStatus = (id: string, status: UploadFile['status']) =>
    setFiles((list) => list.map((f) => (f.id === id ? { ...f, status } : f)));

  const pauseFile = (id: string) => setStatus(id, 'paused');
  const resumeFile = (id: string) => setStatus(id, 'uploading');

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 bg-surface-container text-on-background font-body antialiased">
      <section
        aria-labelledby="upload-modal-title"
        className="bg-surface border border-outline rounded-xl p-6 sm:p-8 w-full max-w-xl shadow-xl flex flex-col gap-6"
      >
        {/* Modal Header */}
        <ModalHeader onClose={onClose} />

        {/* Dropzone */}
        <Dropzone onFiles={addFiles} />

        {/* Upload Queue */}
        <UploadQueue
          files={files}
          onCancel={cancelFile}
          onRetry={retryFile}
          onPause={pauseFile}
          onResume={resumeFile}
        />
        {/* Modal Footer */}
        <ModalFooter onCancel={onClose} onDone={onClose} />
      </section>
    </div>
  );
}
