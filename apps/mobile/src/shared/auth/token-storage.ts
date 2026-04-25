export type AuthTokenSet = {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
  tokenType?: 'Bearer';
};

const ACCESS_TOKEN_KEY = 'mashup.auth.accessToken';
const REFRESH_TOKEN_KEY = 'mashup.auth.refreshToken';
const EXPIRES_AT_KEY = 'mashup.auth.expiresAt';
const LEGACY_ACCESS_TOKEN_KEY = 'accessToken';

function getStorage() {
  try {
    const storage = window.localStorage;

    return typeof storage.getItem === 'function' ? storage : null;
  } catch {
    return null;
  }
}

export function getAccessToken() {
  const storage = getStorage();

  if (!storage) {
    return null;
  }

  return (
    storage.getItem(ACCESS_TOKEN_KEY) ??
    storage.getItem(LEGACY_ACCESS_TOKEN_KEY)
  );
}

export function saveAuthTokens(tokens: AuthTokenSet) {
  const storage = getStorage();

  if (!storage) {
    return;
  }

  storage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
  storage.removeItem(LEGACY_ACCESS_TOKEN_KEY);

  if (tokens.refreshToken) {
    storage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  } else {
    storage.removeItem(REFRESH_TOKEN_KEY);
  }

  if (tokens.expiresAt) {
    storage.setItem(EXPIRES_AT_KEY, String(tokens.expiresAt));
  } else {
    storage.removeItem(EXPIRES_AT_KEY);
  }
}

export function loadAuthTokens(): AuthTokenSet | null {
  const storage = getStorage();
  const accessToken = getAccessToken();

  if (!storage || !accessToken) {
    return null;
  }

  const expiresAt = Number(storage.getItem(EXPIRES_AT_KEY));

  return {
    accessToken,
    refreshToken: storage.getItem(REFRESH_TOKEN_KEY) ?? undefined,
    expiresAt:
      Number.isFinite(expiresAt) && expiresAt > 0 ? expiresAt : undefined,
    tokenType: 'Bearer',
  };
}

export function clearAuthTokens() {
  const storage = getStorage();

  if (!storage) {
    return;
  }

  storage.removeItem(ACCESS_TOKEN_KEY);
  storage.removeItem(REFRESH_TOKEN_KEY);
  storage.removeItem(EXPIRES_AT_KEY);
  storage.removeItem(LEGACY_ACCESS_TOKEN_KEY);
}
