import type { ApiResponseDto } from '../../../shared/api/contracts';
import { apiPath, http } from '../../../shared/api/http';
import type {
  CompleteSignupRequestDto,
  CompleteSignupResponseDto,
  GetAuthMeResponseDto,
  LogoutRequestDto,
  LogoutResponseDto,
  NaverLoginRequestDto,
  NaverLoginResponseDto,
  RefreshTokenRequestDto,
  RefreshTokenResponseDto,
  VerifyInviteCodeRequestDto,
  VerifyInviteCodeResponseDto,
} from './contracts';

export const authApi = {
  loginWithNaver(request: NaverLoginRequestDto) {
    return http
      .post(apiPath('auth/naver/login'), {
        json: request,
      })
      .json<ApiResponseDto<NaverLoginResponseDto>>();
  },

  verifyInviteCode(request: VerifyInviteCodeRequestDto) {
    return http
      .post(apiPath('auth/invite-code/verify'), {
        json: request,
      })
      .json<ApiResponseDto<VerifyInviteCodeResponseDto>>();
  },

  completeSignup(request: CompleteSignupRequestDto) {
    return http
      .post(apiPath('auth/signup/complete'), {
        json: request,
      })
      .json<ApiResponseDto<CompleteSignupResponseDto>>();
  },

  refresh(request: RefreshTokenRequestDto) {
    return http
      .post(apiPath('auth/refresh'), {
        json: request,
      })
      .json<ApiResponseDto<RefreshTokenResponseDto>>();
  },

  logout(request: LogoutRequestDto) {
    return http
      .post(apiPath('auth/logout'), {
        json: request,
      })
      .json<ApiResponseDto<LogoutResponseDto>>();
  },

  getMe() {
    return http
      .get(apiPath('auth/me'))
      .json<ApiResponseDto<GetAuthMeResponseDto>>();
  },
};
