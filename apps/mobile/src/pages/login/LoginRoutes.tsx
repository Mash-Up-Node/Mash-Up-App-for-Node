import { useNavigate, useSearchParams } from '@solidjs/router';
import { createEffect, createSignal } from 'solid-js';
import { routes } from '../../app/navigation/routes';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import { useAuth } from '../../app/providers/AuthProvider';
import type { NaverCallbackSearchParams } from '../../features/auth/model/naver-oauth';
import { LoginPage } from './LoginPage';
import { SignupCodePage } from './SignupCodePage';

export function LoginRoute() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams<NaverCallbackSearchParams>();
  const auth = useAuth();
  const { showFlash } = useAppServices();
  let callbackHandled = false;

  const handleLoginResult = (
    result: Awaited<ReturnType<typeof auth.signInWithNaver>>,
  ) => {
    if (!result) {
      return;
    }

    if (result.status === 'signup-required') {
      showFlash('info', '가입코드 입력 후 회원가입을 완료해주세요.');
      navigate(routes.signup, { replace: true });
      return;
    }

    showFlash('success', '네이버 로그인에 성공했어요.');
    navigate(routes.seminar, { replace: true });
  };

  createEffect(() => {
    if (callbackHandled) {
      return;
    }

    if (searchParams.error) {
      callbackHandled = true;
      showFlash('error', '네이버 로그인이 취소되었어요.');
      navigate(routes.login, { replace: true });
      return;
    }

    if (!searchParams.code || !searchParams.state) {
      return;
    }

    callbackHandled = true;

    void auth
      .completeNaverCallback({
        authorizationCode: searchParams.code,
        state: searchParams.state,
      })
      .then(handleLoginResult)
      .catch(() => {
        showFlash('error', '네이버 로그인 처리에 실패했어요.');
        navigate(routes.login, { replace: true });
      });
  });

  createEffect(() => {
    if (auth.isAuthenticated() && !searchParams.code && !searchParams.error) {
      navigate(routes.seminar, { replace: true });
      return;
    }

    if (auth.isSignupRequired() && !searchParams.code && !searchParams.error) {
      navigate(routes.signup, { replace: true });
    }
  });

  const handleNaverLogin = async () => {
    try {
      const result = await auth.signInWithNaver();

      handleLoginResult(result);
    } catch {
      showFlash('error', '네이버 로그인을 시작하지 못했어요.');
    }
  };

  return (
    <LoginPage
      isLoading={auth.status() === 'signing-in'}
      onNaverLogin={handleNaverLogin}
    />
  );
}

export function SignupCodeRoute() {
  const navigate = useNavigate();
  const auth = useAuth();
  const { showFlash } = useAppServices();
  const [inviteCode, setInviteCode] = createSignal('');
  const [errorMessage, setErrorMessage] = createSignal<string>();

  const logout = async () => {
    await auth.signOut();
    navigate(routes.login, { replace: true });
  };

  const submit = async () => {
    const code = inviteCode().trim().toUpperCase();

    if (!code) {
      return;
    }

    setErrorMessage(undefined);

    try {
      await auth.completeSignup(code);
      showFlash('success', '회원가입이 완료되었어요.');
      navigate(routes.seminar, { replace: true });
    } catch {
      setErrorMessage('가입코드가 일치하지 않아요.');
    }
  };

  return (
    <SignupCodePage
      inviteCode={inviteCode()}
      isLoading={auth.status() === 'signing-in'}
      errorMessage={errorMessage()}
      onInviteCodeInput={(value) => {
        setInviteCode(value);
        setErrorMessage(undefined);
      }}
      onSubmit={submit}
      onLogout={logout}
    />
  );
}
