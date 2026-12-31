export type UploadStatus =
  | "idle"
  | "uploading"
  | "paused"
  | "failed"
  | "completed";

export interface UploadItemState {
  fileId: string;
  fileName: string;
  progress: number;
  status: UploadStatus;
  error?: string;
}

type Listener = () => void;

class UploadStore {
  private uploads: Record<string, UploadItemState> = {};
  private controllers: Record<string, AbortController> = {};
  private listeners = new Set<Listener>();

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = (): Record<string, UploadItemState> => this.uploads;

  setUpload(fileId: string, item: UploadItemState): void {
    this.uploads = { ...this.uploads, [fileId]: item };
    this.emit();
  }

  updateUpload(fileId: string, patch: Partial<UploadItemState>): void {
    const existing = this.uploads[fileId];
    if (!existing) return;
    this.uploads = {
      ...this.uploads,
      [fileId]: { ...existing, ...patch },
    };
    this.emit();
  }

  removeUpload(fileId: string): void {
    const next = { ...this.uploads };
    delete next[fileId];
    this.uploads = next;
    delete this.controllers[fileId];
    this.emit();
  }

  setController(fileId: string, controller: AbortController): void {
    this.controllers[fileId] = controller;
  }

  abortController(fileId: string): void {
    this.controllers[fileId]?.abort();
    delete this.controllers[fileId];
  }

  isAborted(fileId: string): boolean {
    return Boolean(this.controllers[fileId]?.signal.aborted);
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }
}

export const uploadStore = new UploadStore();