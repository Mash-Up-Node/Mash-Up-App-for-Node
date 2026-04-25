export type AuthPlatformResponseDto =
  | 'NODE'
  | 'SPRING'
  | 'WEB'
  | 'iOS'
  | 'ANDROID'
  | 'DESIGN';

export type GenerationStatusResponseDto = 'ACTIVE' | 'INACTIVE';

export type ActivityRoleResponseDto = 'MEMBER' | 'LEADER' | 'STAFF';

export type ActivityStatusResponseDto = 'ACTIVE' | 'INACTIVE';

export type NaverLoginRequestDto = {
  authorizationCode: string;
};

export type NaverLoginCompletedResponseDto = {
  memberId: number;
  signupCompleted: true;
  accessToken: string;
  refreshToken: string;
};

export type NaverLoginSignupRequiredResponseDto = {
  memberId: number;
  signupCompleted: false;
};

export type NaverLoginResponseDto =
  | NaverLoginCompletedResponseDto
  | NaverLoginSignupRequiredResponseDto;

export type VerifyInviteCodeRequestDto = {
  inviteCode: string;
};

export type VerifyInviteCodeResponseDto = {
  inviteCode: string;
  generation: {
    id: number;
    number: number;
    status: GenerationStatusResponseDto;
  };
  platform: AuthPlatformResponseDto;
  expiresAt: string;
};

export type CompleteSignupRequestDto = {
  name: string;
  platform: AuthPlatformResponseDto;
  inviteCode: string;
};

export type CompleteSignupResponseDto = {
  memberId: number;
  signupCompleted: true;
  generation: {
    id: number;
    number: number;
  };
  activity: {
    platform: AuthPlatformResponseDto;
    role: ActivityRoleResponseDto;
    status: ActivityStatusResponseDto;
  };
  accessToken: string;
  refreshToken: string;
};

export type RefreshTokenRequestDto = {
  refreshToken: string;
};

export type RefreshTokenResponseDto = {
  accessToken: string;
  refreshToken: string;
};

export type LogoutRequestDto = {
  refreshToken: string;
};

export type LogoutResponseDto = {
  loggedOut: true;
};

export type GetAuthMeResponseDto = {
  memberId: number;
  authenticated: boolean;
  signupCompleted: boolean;
  name: string;
};
