import { useCallback, useState } from 'react';
import { fileServices } from '../services/fileServices';
import { uploadStore } from '../../../shared';
import { useUpload } from './useUpload';

export function useRetryUpload() {
  const [isRetrying, setIsRetrying] = useState(false);
  const { upload } = useUpload();

  const retry = useCallback(
    async (fileId: string, file?: File) => {
      setIsRetrying(true);
      uploadStore.updateUpload(fileId, {
        status: 'uploading',
        error: undefined,
      });

      try {
        await fileServices.retry(fileId);
        if (file) {
          await upload(file, fileId);
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Retry failed';
        uploadStore.updateUpload(fileId, { status: 'failed', error: message });
      } finally {
        setIsRetrying(false);
      }
    },
    [upload]
  );

  return { retry, isRetrying };
}
