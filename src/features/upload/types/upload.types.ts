export type UploadStatus = 'uploading' | 'success' | 'error';

export interface UploadFile {
  id: string;
  name: string;
  status: UploadStatus;
  detail: string;
  progress?: number; // 0-100, used while uploading
}