import { useCallback, useState } from "react";
import { fileServices } from "../services/fileServices";
import { uploadStore } from "../../../shared";

export function useDeleteUpload() {
  const [isDeleting, setIsDeleting] = useState(false);

  const remove = useCallback(async (fileId: string) => {
    setIsDeleting(true);
    uploadStore.abortController(fileId);

    try {
      await fileServices.delete(fileId);
      uploadStore.removeUpload(fileId);
    } finally {
      setIsDeleting(false);
    }
  }, []);

  return { remove, isDeleting };
}