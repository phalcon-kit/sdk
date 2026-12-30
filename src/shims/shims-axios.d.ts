// In a file named `axios.d.ts` (or another appropriate file in your `types` directory)
import { AxiosRequestConfig } from 'axios';

declare module 'axios' {
  export interface AxiosRequestConfig {
    serviceInstance?: Service;
    /** Set on the request sent again after a 401, so it is not retried twice */
    retriedOnUnauthorized?: boolean;
  }
}
