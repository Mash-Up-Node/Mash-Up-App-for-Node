import { HttpResponse, http } from 'msw';
import type {
  CompleteSignupRequestDto,
  LogoutRequestDto,
  NaverLoginRequestDto,
  RefreshTokenRequestDto,
  VerifyInviteCodeRequestDto,
} from '../../features/auth/api/contracts';
import type {
  ApiErrorResponseDto,
  ApiResponseDto,
} from '../../shared/api/contracts';
import {
  authMeMockResponse,
  completeSignupMockResponse,
  naverLoginCompletedMockResponse,
  signupRequiredMockResponse,
  validInviteCode,
  verifyInviteCodeMockResponse,
} from '../fixtures/auth';

const json = <TData>(data: TData) =>
  HttpResponse.json<ApiResponseDto<TData>>({ data });

const errorJson = (body: ApiErrorResponseDto, status: number) =>
  HttpResponse.json(body, { status });

export const authHandlers = [
  http.post('*/auth/naver/login', async ({ request }) => {
    const body = (await request.json()) as Partial<NaverLoginRequestDto>;

    if (!body.authorizationCode) {
      return errorJson(
        {
          code: 'INVALID_NAVER_LOGIN_REQUEST',
          message: '네이버 로그인 요청 정보가 올바르지 않습니다.',
        },
        400,
      );
    }

    if (body.authorizationCode === 'mock-completed-naver-code') {
      return json(naverLoginCompletedMockResponse);
    }

    return json(signupRequiredMockResponse);
  }),

  http.post('*/auth/invite-code/verify', async ({ request }) => {
    const body = (await request.json()) as Partial<VerifyInviteCodeRequestDto>;

    if (body.inviteCode !== validInviteCode) {
      return errorJson(
        {
          code: 'INVALID_INVITE_CODE',
          message: '가입코드가 일치하지 않아요.',
        },
        404,
      );
    }

    return json(verifyInviteCodeMockResponse);
  }),

  http.post('*/auth/signup/complete', async ({ request }) => {
    const body = (await request.json()) as Partial<CompleteSignupRequestDto>;

    if (!body.name || !body.platform || !body.inviteCode) {
      return errorJson(
        {
          code: 'PROFILE_REQUIRED_FIELD_MISSING',
          message: '필수 입력값이 누락되었습니다.',
        },
        400,
      );
    }

    if (body.inviteCode !== validInviteCode) {
      return errorJson(
        {
          code: 'INVALID_INVITE_CODE',
          message: '가입코드가 일치하지 않아요.',
        },
        404,
      );
    }

    if (body.platform !== verifyInviteCodeMockResponse.platform) {
      return errorJson(
        {
          code: 'INVITE_CODE_PLATFORM_MISMATCH',
          message: '선택한 플랫폼과 가입코드의 플랫폼이 일치하지 않습니다.',
        },
        422,
      );
    }

    return json(completeSignupMockResponse);
  }),

  http.post('*/auth/refresh', async ({ request }) => {
    const body = (await request.json()) as Partial<RefreshTokenRequestDto>;

    if (!body.refreshToken) {
      return errorJson(
        {
          code: 'INVALID_REFRESH_TOKEN',
          message: '유효하지 않은 refresh token입니다.',
        },
        401,
      );
    }

    return json({
      accessToken: 'mock-access-token-refreshed',
      refreshToken: 'mock-refresh-token-refreshed',
    });
  }),

  http.post('*/auth/logout', async ({ request }) => {
    const body = (await request.json()) as Partial<LogoutRequestDto>;

    if (!body.refreshToken) {
      return errorJson(
        {
          code: 'UNAUTHORIZED',
          message: '인증이 필요합니다.',
        },
        401,
      );
    }

    return json({ loggedOut: true });
  }),

  http.get('*/auth/me', () => {
    return json(authMeMockResponse);
  }),
];
