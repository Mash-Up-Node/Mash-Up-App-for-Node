import ky from 'ky';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const http = ky.create({
  ...(API_BASE_URL ? { prefixUrl: API_BASE_URL } : {}),
  hooks: {
    beforeRequest: [
      ({ request }) => {
        const accessToken = window.localStorage.getItem('accessToken');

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
