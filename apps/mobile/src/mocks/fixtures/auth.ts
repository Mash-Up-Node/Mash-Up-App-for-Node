import type {
  CompleteSignupResponseDto,
  GetAuthMeResponseDto,
  NaverLoginCompletedResponseDto,
  NaverLoginSignupRequiredResponseDto,
  VerifyInviteCodeResponseDto,
} from '../../features/auth/api/contracts';

export const validInviteCode = 'NOABWOSN';

export const signupRequiredMockResponse: NaverLoginSignupRequiredResponseDto = {
  memberId: 1,
  signupCompleted: false,
};

export const naverLoginCompletedMockResponse: NaverLoginCompletedResponseDto = {
  memberId: 1,
  signupCompleted: true,
  accessToken: 'mock-access-token',
  refreshToken: 'mock-refresh-token',
};

export const verifyInviteCodeMockResponse: VerifyInviteCodeResponseDto = {
  inviteCode: validInviteCode,
  generation: {
    id: 15,
    number: 15,
    status: 'ACTIVE',
  },
  platform: 'NODE',
  expiresAt: '2025-08-31T00:00:00Z',
};

export const completeSignupMockResponse: CompleteSignupResponseDto = {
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
  accessToken: 'mock-access-token',
  refreshToken: 'mock-refresh-token',
};

export const authMeMockResponse: GetAuthMeResponseDto = {
  memberId: 1,
  authenticated: true,
  signupCompleted: true,
  name: '김매숑',
};
