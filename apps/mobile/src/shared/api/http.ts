import ky from 'ky';
import { getAccessToken } from '../auth/token-storage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const http = ky.create({
  ...(API_BASE_URL ? { prefixUrl: API_BASE_URL } : {}),
  credentials: 'include',
  hooks: {
    beforeRequest: [
      ({ request }) => {
        const accessToken = getAccessToken();

        if (accessToken) {
          request.headers.set('Authorization', `Bearer ${accessToken}`);
        }
      },
    ],
  },
});

export function apiPath(path: string) {
  const normalizedPath = path.replace(/^\/+/, '');

  return API_BASE_URL ? normalizedPath : `/${normalizedPath}`;
}
