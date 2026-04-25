export type ApiMode = 'mock' | 'msw' | 'server';

const API_MODE = import.meta.env.VITE_API_MODE;

export function getApiMode(): ApiMode {
  if (API_MODE === 'mock' || API_MODE === 'msw' || API_MODE === 'server') {
    return API_MODE;
  }

  return import.meta.env.DEV ? 'msw' : 'server';
}

export function shouldEnableMsw() {
  if (getApiMode() !== 'msw') {
    return false;
  }

  return (
    import.meta.env.VITE_ENABLE_MSW === 'true' ||
    (import.meta.env.DEV && import.meta.env.VITE_ENABLE_MSW !== 'false')
  );
}
