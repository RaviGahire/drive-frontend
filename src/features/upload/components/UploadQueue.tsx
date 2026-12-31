import {UploadItem} from './UploadItem';
import type { UploadFile } from '../types/upload.types';

interface Props {
  files: UploadFile[];
  onCancel: (id: string) => void;
  onRetry: (id: string) => void;
  onPause: (id: string) => void;
  onResume: (id: string) => void;
  
}


export  function UploadQueue({ files, onCancel, onRetry ,onPause,onResume}: Props) {
  
  console.log(files)
  if (files.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-label text-label-md text-on-surface-variant">
        Upload queue ({files.length} {files.length === 1 ? 'file' : 'files'})
      </h2>
      {files.map((file) => (
        <UploadItem key={file.id} file={file} onCancel={onCancel} onRetry={onRetry} onPause={onPause}  onResume={onResume}/>
      ))}
    </div>
  );
}