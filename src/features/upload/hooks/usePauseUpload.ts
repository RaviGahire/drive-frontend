import { useCallback, useState } from "react";
import { fileServices } from "../services/fileServices";
import { uploadStore } from "../../../shared";

export function usePauseUpload() {
  const [isPausing, setIsPausing] = useState(false);

  const pause = useCallback(async (fileId: string) => {
    setIsPausing(true);
    uploadStore.abortController(fileId);
    uploadStore.updateUpload(fileId, { status: "paused" });

    try {
      await fileServices.pause(fileId);
    } finally {
      setIsPausing(false);
    }
  }, []);

  return { pause, isPausing };
}