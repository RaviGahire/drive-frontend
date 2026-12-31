export type UploadStatus = "uploading" | "paused" | "failed" | "completed" | "idle";

export interface UploadFile {
  id: string;
  name: string;
  status: UploadStatus,
  detail: string;
  progress: number;
  error?: string;
}