const NAVER_AUTHORIZE_URL = 'https://nid.naver.com/oauth2.0/authorize';
const NAVER_OAUTH_STATE_KEY = 'mashup.auth.naverState';

export type NaverCallbackSearchParams = {
  code?: string;
  state?: string;
  error?: string;
  error_description?: string;
};

function getStorage() {
  try {
    const storage = window.localStorage;

    return typeof storage.getItem === 'function' ? storage : null;
  } catch {
    return null;
  }
}

export function getNaverRedirectUri() {
  return import.meta.env.VITE_NAVER_REDIRECT_URI || window.location.origin;
}

export function shouldUseMockNaverLogin() {
  const mswEnabled =
    import.meta.env.VITE_ENABLE_MSW === 'true' ||
    (import.meta.env.DEV && import.meta.env.VITE_ENABLE_MSW !== 'false');

  return mswEnabled || !import.meta.env.VITE_NAVER_CLIENT_ID;
}

export function createNaverOauthState() {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);

  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(
    '',
  );
}

export function savePendingNaverState(state: string) {
  getStorage()?.setItem(NAVER_OAUTH_STATE_KEY, state);
}

export function consumePendingNaverState() {
  const storage = getStorage();
  const state = storage?.getItem(NAVER_OAUTH_STATE_KEY) ?? null;

  storage?.removeItem(NAVER_OAUTH_STATE_KEY);

  return state;
}

export function createNaverAuthorizationUrl({
  state,
  redirectUri = getNaverRedirectUri(),
}: {
  state: string;
  redirectUri?: string;
}) {
  const clientId = import.meta.env.VITE_NAVER_CLIENT_ID;

  if (!clientId) {
    throw new Error('VITE_NAVER_CLIENT_ID is required for Naver OAuth.');
  }

  const searchParams = new URLSearchParams({
    response_type: 'code',
    client_id: clientId,
    redirect_uri: redirectUri,
    state,
  });

  return `${NAVER_AUTHORIZE_URL}?${searchParams.toString()}`;
}
