import { useCallback, useState } from "react";
import { fileServices } from "../services/fileServices";
import { uploadStore } from "../../../shared";

export function useResumeUpload() {
  const [isResuming, setIsResuming] = useState(false);

  const resume = useCallback(async (fileId: string) => {
    setIsResuming(true);
    uploadStore.updateUpload(fileId, { status: "uploading", error: undefined });

    try {
      await fileServices.resume(fileId);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Resume failed";
      uploadStore.updateUpload(fileId, { status: "failed", error: message });
    } finally {
      setIsResuming(false);
    }
  }, []);

  return { resume, isResuming };
}