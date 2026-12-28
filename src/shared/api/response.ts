import type { AxiosError } from "axios";
import {API} from "./api"

export interface ApiErrorResponse {
  message?: string;
  code?: string;
}

API.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    const status = error.response?.status;
    const data = error.response?.data;

    if (status === 401) {
      window.dispatchEvent(new CustomEvent('auth:unauthorized'));
    }

    return Promise.reject({
      status: status ?? 0,
      message: data?.message ?? error.message ?? 'Network error',
      code: data?.code,
    });
  }
);

