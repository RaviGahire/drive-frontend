import { useMemo, useRef, useState } from 'react';
import { ModalHeader } from './components/ModalHeader';
import { Dropzone } from './components/Dropzone';
import { UploadQueue } from './components/UploadQueue';
import { ModalFooter } from './components/ModalFooter';
import type { UploadFile } from './types/upload.types';
import { useUpload } from './hooks/useUpload';
import { usePauseUpload } from './hooks/usePauseUpload';
import { useResumeUpload } from './hooks/useResumeUpload';
import { useRetryUpload } from './hooks/useRetryUpload';
import { useDeleteUpload } from './hooks/useDeleteUpload';

export function UploadModal({ onClose }: { onClose: () => void }) {
  const [detailsById, setDetailsById] = useState<Record<string, string>>({});
  const filesByIdRef = useRef<Record<string, File>>({});

  const { upload, uploads } = useUpload();
  const { pause, isPausing } = usePauseUpload();
  const { resume, isResuming } = useResumeUpload();
  const { retry, isRetrying } = useRetryUpload();
  const { remove, isDeleting } = useDeleteUpload();

  const files: UploadFile[] = useMemo(
    () =>
      Object.values(uploads).map((item) => ({
        id: item.fileId,
        name: item.fileName,
        status: item.status === 'completed' ? 'completed' : item.status,
        detail: detailsById[item.fileId] ?? '',
        progress: item.progress,
      })),
    [uploads, detailsById]
  );

  const addFiles = (selected: File[]) => {
    const nextDetails: Record<string, string> = {};

    selected.forEach((file) => {
      const fileId = crypto.randomUUID();
      filesByIdRef.current[fileId] = file;
      nextDetails[fileId] = `${(file.size / 1024 / 1024).toFixed(1)} MB`;

      void upload(file, fileId);
    });

    setDetailsById((prev) => ({ ...prev, ...nextDetails }));
  };

  const cancelFile = (id: string) => {
    delete filesByIdRef.current[id];
    setDetailsById((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    void remove(id);
  };

  const retryFile = (id: string) => {
    const originalFile = filesByIdRef.current[id];
    void retry(id, originalFile);
  };

  const pauseFile = (id: string) => {
    void pause(id);
  };

  const resumeFile = (id: string) => {
    void resume(id);
  };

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
        <ModalFooter
          onCancel={onClose}
          onDone={onClose}
          // disabled={isPausing || isResuming || isRetrying || isDeleting}
        />
      </section>
    </div>
  );
}