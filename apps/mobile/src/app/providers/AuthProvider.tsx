import {
  type Accessor,
  type JSX,
  createContext,
  createSignal,
  useContext,
} from 'solid-js';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { authApi } from '../../features/auth/api/client';
import type {
  AuthPlatformResponseDto,
  CompleteSignupRequestDto,
  CompleteSignupResponseDto,
  GetAuthMeResponseDto,
  NaverLoginResponseDto,
  VerifyInviteCodeResponseDto,
} from '../../features/auth/api/contracts';
import {
  consumePendingNaverState,
  createNaverAuthorizationUrl,
  createNaverOauthState,
  savePendingNaverState,
  shouldUseMockNaverLogin,
} from '../../features/auth/model/naver-oauth';
import {
  clearAuthTokens,
  loadAuthTokens,
  saveAuthTokens,
  type AuthTokenSet,
} from '../../shared/auth/token-storage';

export type AuthMember = {
  id: number;
  name: string;
  platform?: AuthPlatformResponseDto;
  platformLabel?: string;
  generationNumber?: number;
  role?: string;
  status?: string;
};

export type PendingSignup = {
  memberId: number;
  name: string;
};

export type AuthSession = AuthTokenSet & {
  member: AuthMember;
};

type AuthStatus = 'idle' | 'signing-in' | 'signup-required' | 'authenticated';

type NaverCallbackRequest = {
  authorizationCode: string;
  state: string;
};

type NaverLoginResult =
  | { status: 'authenticated'; session: AuthSession }
  | { status: 'signup-required'; pendingSignup: PendingSignup };

type AuthContextValue = {
  session: Accessor<AuthSession | null>;
  member: Accessor<AuthMember | null>;
  pendingSignup: Accessor<PendingSignup | null>;
  status: Accessor<AuthStatus>;
  isAuthenticated: Accessor<boolean>;
  isSignupRequired: Accessor<boolean>;
  isMockLogin: Accessor<boolean>;
  signInWithNaver: () => Promise<NaverLoginResult | null>;
  completeNaverCallback: (
    request: NaverCallbackRequest,
  ) => Promise<NaverLoginResult>;
  verifyInviteCode: (
    inviteCode: string,
  ) => Promise<VerifyInviteCodeResponseDto>;
  completeSignup: (inviteCode: string) => Promise<AuthSession>;
  signOut: () => Promise<void>;
};

const AUTH_SESSION_KEY = 'mashup.auth.session';
const PENDING_SIGNUP_KEY = 'mashup.auth.pendingSignup';
const MOCK_NAVER_CODE = 'mock-naver-authorization-code';
const DEFAULT_SIGNUP_NAME = '김매숑';
// TEMP: Local backend integration can start before OAuth/signup endpoints are ready.
// Remove this flag path once /auth/naver/login and /auth/signup/complete are wired.
const SHOULD_BYPASS_AUTH_API =
  import.meta.env.VITE_TEMP_AUTH_BYPASS === 'true';

const platformLabelByValue: Record<AuthPlatformResponseDto, string> = {
  DESIGN: 'Product Design',
  ANDROID: 'Android',
  iOS: 'iOS',
  WEB: 'Web',
  SPRING: 'Spring',
  NODE: 'Node',
};

const AuthContext = createContext<AuthContextValue>();

function getStorage() {
  try {
    const storage = window.localStorage;

    return typeof storage.getItem === 'function' ? storage : null;
  } catch {
    return null;
  }
}

function loadStoredSession(): AuthSession | null {
  const tokens = loadAuthTokens();
  const rawSession = getStorage()?.getItem(AUTH_SESSION_KEY);

  if (!tokens || !rawSession) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawSession) as Pick<AuthSession, 'member'>;

    return {
      ...tokens,
      member: parsed.member,
    };
  } catch {
    return null;
  }
}

function loadPendingSignup(): PendingSignup | null {
  const rawPendingSignup = getStorage()?.getItem(PENDING_SIGNUP_KEY);

  if (!rawPendingSignup) {
    return null;
  }

  try {
    return JSON.parse(rawPendingSignup) as PendingSignup;
  } catch {
    return null;
  }
}

function saveSession(session: AuthSession) {
  saveAuthTokens(session);
  getStorage()?.setItem(
    AUTH_SESSION_KEY,
    JSON.stringify({ member: session.member }),
  );
  getStorage()?.removeItem(PENDING_SIGNUP_KEY);
}

function savePendingSignup(pendingSignup: PendingSignup) {
  getStorage()?.setItem(PENDING_SIGNUP_KEY, JSON.stringify(pendingSignup));
}

function clearAuthState() {
  clearAuthTokens();
  getStorage()?.removeItem(AUTH_SESSION_KEY);
  getStorage()?.removeItem(PENDING_SIGNUP_KEY);
}

function createTokenSet(response: {
  accessToken: string;
  refreshToken: string;
}): AuthTokenSet {
  return {
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
    tokenType: 'Bearer',
  };
}

function mapSessionFromSignup(
  response: CompleteSignupResponseDto,
  name: string,
): AuthSession {
  const platform = response.activity.platform;

  return {
    ...createTokenSet(response),
    member: {
      id: response.memberId,
      name,
      platform,
      platformLabel: platformLabelByValue[platform],
      generationNumber: response.generation.number,
      role: response.activity.role,
      status: response.activity.status,
    },
  };
}

function mapSessionFromNaverLogin(
  response: Extract<NaverLoginResponseDto, { signupCompleted: true }>,
  me?: GetAuthMeResponseDto,
): AuthSession {
  return {
    ...createTokenSet(response),
    member: {
      id: response.memberId,
      name: me?.name ?? DEFAULT_SIGNUP_NAME,
    },
  };
}

function createTemporarySignupResponse(): CompleteSignupResponseDto {
  return {
    memberId: 1,
    signupCompleted: true,
    generation: {
      id: 15,
      number: 15,
    },
    activity: {
      platform: 'NODE',
      role: 'MEMBER',
      status: 'ACTIVE',
    },
    accessToken: 'local-dev-access-token',
    refreshToken: 'local-dev-refresh-token',
  };
}

export function AuthProvider(props: { children: JSX.Element }) {
  const [session, setSession] = createSignal<AuthSession | null>(
    loadStoredSession(),
  );
  const [pendingSignup, setPendingSignup] = createSignal<PendingSignup | null>(
    loadPendingSignup(),
  );
  const [status, setStatus] = createSignal<AuthStatus>(
    session() ? 'authenticated' : pendingSignup() ? 'signup-required' : 'idle',
  );
  const [isMockLogin] = createSignal(shouldUseMockNaverLogin());

  const persistSession = (nextSession: AuthSession) => {
    saveSession(nextSession);
    setSession(nextSession);
    setPendingSignup(null);
    setStatus('authenticated');

    return nextSession;
  };

  const persistPendingSignup = (nextPendingSignup: PendingSignup) => {
    savePendingSignup(nextPendingSignup);
    setPendingSignup(nextPendingSignup);
    setSession(null);
    setStatus('signup-required');

    return nextPendingSignup;
  };

  const finishNaverLogin = async (response: NaverLoginResponseDto) => {
    if (!response.signupCompleted) {
      const nextPendingSignup = persistPendingSignup({
        memberId: response.memberId,
        name: DEFAULT_SIGNUP_NAME,
      });

      return {
        status: 'signup-required',
        pendingSignup: nextPendingSignup,
      } satisfies NaverLoginResult;
    }

    const tokens = createTokenSet(response);
    saveAuthTokens(tokens);

    const me = await authApi
      .getMe()
      .then((meResponse) => meResponse.data)
      .catch(() => undefined);
    const nextSession = persistSession(mapSessionFromNaverLogin(response, me));

    return {
      status: 'authenticated',
      session: nextSession,
    } satisfies NaverLoginResult;
  };

  const completeNaverCallback = async (request: NaverCallbackRequest) => {
    setStatus('signing-in');

    const expectedState = consumePendingNaverState();

    if (!expectedState || expectedState !== request.state) {
      setStatus(session() ? 'authenticated' : 'idle');
      throw new Error('Naver OAuth state mismatch.');
    }

    try {
      const response = await authApi.loginWithNaver({
        authorizationCode: request.authorizationCode,
      });

      return finishNaverLogin(response.data);
    } catch (error) {
      setStatus(
        session()
          ? 'authenticated'
          : pendingSignup()
            ? 'signup-required'
            : 'idle',
      );
      throw error;
    }
  };

  const signInWithNaver = async () => {
    setStatus('signing-in');

    if (SHOULD_BYPASS_AUTH_API) {
      // TEMP: Treat Naver login as successful but signup-incomplete for local
      // server testing until the real OAuth endpoint is available.
      const nextPendingSignup = persistPendingSignup({
        memberId: 1,
        name: DEFAULT_SIGNUP_NAME,
      });

      return {
        status: 'signup-required',
        pendingSignup: nextPendingSignup,
      } satisfies NaverLoginResult;
    }

    const state = createNaverOauthState();

    savePendingNaverState(state);

    if (isMockLogin()) {
      return completeNaverCallback({
        authorizationCode: MOCK_NAVER_CODE,
        state,
      });
    }

    const authorizationUrl = createNaverAuthorizationUrl({ state });

    if (Capacitor.isNativePlatform()) {
      await Browser.open({ url: authorizationUrl });
      return null;
    }

    window.location.assign(authorizationUrl);

    return null;
  };

  const verifyInviteCode = async (inviteCode: string) => {
    const response = await authApi.verifyInviteCode({ inviteCode });

    return response.data;
  };

  const completeSignup = async (inviteCode: string) => {
    const currentPendingSignup = pendingSignup();

    if (!currentPendingSignup) {
      throw new Error('Pending signup state is required.');
    }

    setStatus('signing-in');

    if (SHOULD_BYPASS_AUTH_API) {
      // TEMP: Accept any non-empty invite code in local server mode so the app
      // can test authenticated screens before signup APIs are implemented.
      return persistSession(
        mapSessionFromSignup(
          createTemporarySignupResponse(),
          currentPendingSignup.name,
        ),
      );
    }

    try {
      const verifiedInvite = await verifyInviteCode(inviteCode);
      const request = {
        name: currentPendingSignup.name,
        platform: verifiedInvite.platform,
        inviteCode,
      } satisfies CompleteSignupRequestDto;
      const response = await authApi.completeSignup(request);

      return persistSession(
        mapSessionFromSignup(response.data, currentPendingSignup.name),
      );
    } catch (error) {
      setStatus('signup-required');
      throw error;
    }
  };

  const signOut = async () => {
    const currentSession = session();

    try {
      if (currentSession?.refreshToken) {
        await authApi.logout({ refreshToken: currentSession.refreshToken });
      }
    } catch {
      // The user should still leave the local session even if server logout fails.
    } finally {
      clearAuthState();
      setSession(null);
      setPendingSignup(null);
      setStatus('idle');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        member: () => session()?.member ?? null,
        pendingSignup,
        status,
        isAuthenticated: () => Boolean(session()),
        isSignupRequired: () => Boolean(pendingSignup()),
        isMockLogin,
        signInWithNaver,
        completeNaverCallback,
        verifyInviteCode,
        completeSignup,
        signOut,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return auth;
}
