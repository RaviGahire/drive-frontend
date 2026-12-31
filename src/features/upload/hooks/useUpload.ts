import { useCallback, useSyncExternalStore } from "react";
import { fileServices } from "../services/fileServices";
import { uploadStore } from "../../../shared";

export function useUpload() {

  const uploads = useSyncExternalStore(

    uploadStore.subscribe,

    uploadStore.getSnapshot,

    uploadStore.getSnapshot
  );

  const upload = useCallback(

    async (file: File, fileId: string, extraFields?: Record<string, string>) => {

      const controller = new AbortController();

      uploadStore.setController(fileId, controller);

      uploadStore.setUpload(fileId, {
        fileId,
        fileName: file.name,
        progress: 0,
        status: "uploading",
      });

      const formData = new FormData();
      formData.append("file", file);

      formData.append("fileId", fileId);

      if (extraFields) {
        Object.entries(extraFields).forEach(([key, value]) => {
          formData.append(key, value);
        });
      }

      try {

        await fileServices.upload(formData);

        uploadStore.updateUpload(fileId, {
            progress: 100,
          status: "completed",
          error: undefined,
        });
        
      } catch (err: unknown) {
        if (controller.signal.aborted) {
          uploadStore.updateUpload(fileId, { status: "paused" });
          return;
        }
        const message = err instanceof Error ? err.message : "Upload failed";
        uploadStore.updateUpload(fileId, { status: "failed", error: message });
      } finally {
        uploadStore.abortController(fileId);
      }
    },
    []
  );

  return { uploads, upload };
}