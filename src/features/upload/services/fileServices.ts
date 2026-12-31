import { API } from "../../../shared/api/api";

export const fileServices = {
  upload: (data: FormData | string) => 
    API.post('api/files/upload', data),

  pause: (fileId: string) => 
    API.post(`api/files/${fileId}/pause`),

  resume: (fileId: string) => 
    API.post(`api/files/${fileId}/resume`),

  retry: (fileId: string) => 
    API.post(`api/files/${fileId}/retry`),

  delete: (fileId: string) => 
    API.delete(`api/files/${fileId}`),
  
};