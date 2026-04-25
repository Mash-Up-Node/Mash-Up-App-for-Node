import type {
  CompleteSignupRequestDto,
  LogoutRequestDto,
  NaverLoginRequestDto,
  RefreshTokenRequestDto,
  VerifyInviteCodeRequestDto,
} from '../features/auth/api/contracts';
import type {
  CreateDanggnFeverRequestDto,
  CreateDanggnShakeRequestDto,
} from '../features/carrot/api/contracts';
import type {
  ClaimMissionRequestDto,
  FeedPopcornRequestDto,
} from '../features/mascot/api/contracts';
import type {
  ApiErrorResponseDto,
  ApiResponseDto,
} from '../shared/api/contracts';
import {
  authMeMockResponse,
  completeSignupMockResponse,
  naverLoginCompletedMockResponse,
  signupRequiredMockResponse,
  validInviteCode,
  verifyInviteCodeMockResponse,
} from './fixtures/auth';
import {
  danggnRoundMockState,
  danggnRoundsMockResponse,
} from './fixtures/carrot';
import { mascotMockState } from './fixtures/mascot';
import {
  mypageMeMockResponse,
  mypageScoreHistoriesMockResponse,
} from './fixtures/mypage';
import {
  attendancePlatformMembersMockResponse,
  attendancePlatformsMockResponse,
  seminarDetailsMockResponse,
  seminarsMockResponse,
  weeklySeminarMockResponse,
} from './fixtures/seminar';

type MockResolver = (
  request: Request,
  url: URL,
  path: string,
) => Promise<Response | undefined> | Response | undefined;

let installed = false;

const json = <TData>(data: TData, status = 200) =>
  createJsonResponse({ data } satisfies ApiResponseDto<TData>, status);

const errorJson = (body: ApiErrorResponseDto, status: number) =>
  createJsonResponse(body, status);

function createJsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

async function readJson<TRequest>(
  request: Request,
): Promise<Partial<TRequest>> {
  try {
    return (await request.clone().json()) as Partial<TRequest>;
  } catch {
    return {} as Partial<TRequest>;
  }
}

function normalizePath(url: URL) {
  return url.pathname.replace(/\/+$/, '') || '/';
}

function isKnownDanggnRound(roundId: number | undefined) {
  return danggnRoundsMockResponse.some((round) => round.roundId === roundId);
}

let danggnFeverRequestCount = 0;

function getSeminarDetail(seminarId: string) {
  return seminarDetailsMockResponse[seminarId] ?? null;
}

async function resolveAuth(request: Request, _url: URL, path: string) {
  if (request.method === 'POST' && path === '/auth/naver/login') {
    const body = await readJson<NaverLoginRequestDto>(request);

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
  }

  if (request.method === 'POST' && path === '/auth/invite-code/verify') {
    const body = await readJson<VerifyInviteCodeRequestDto>(request);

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
  }

  if (request.method === 'POST' && path === '/auth/signup/complete') {
    const body = await readJson<CompleteSignupRequestDto>(request);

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

    return json(completeSignupMockResponse, 201);
  }

  if (request.method === 'POST' && path === '/auth/refresh') {
    const body = await readJson<RefreshTokenRequestDto>(request);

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
  }

  if (request.method === 'POST' && path === '/auth/logout') {
    const body = await readJson<LogoutRequestDto>(request);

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
  }

  if (request.method === 'GET' && path === '/auth/me') {
    return json(authMeMockResponse);
  }

  return undefined;
}

async function resolveMascot(request: Request, _url: URL, path: string) {
  if (request.method === 'GET' && path === '/mashong/mission') {
    return json({
      missions: mascotMockState.missions,
    });
  }

  if (request.method === 'POST' && path === '/mashong/mission') {
    const body = await readJson<ClaimMissionRequestDto>(request);
    const mission = mascotMockState.missions.find(
      (item) => item.id === body.missionId,
    );

    if (!mission) {
      return errorJson(
        {
          code: 'MEMBER_NOT_FOUND',
          message: '회원 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    if (mission.isRewarded === 1) {
      return errorJson(
        {
          code: 'REWARDS_ALREADY_RECEIVRD',
          message: '이미 처리된 미션입니다.',
        },
        400,
      );
    }

    mission.isRewarded = 1;
    mission.currentScore = mission.goal;
    mascotMockState.popcorn.popcorn += mission.reward;

    return json({});
  }

  if (request.method === 'POST' && path === '/mashong/attendance') {
    if (mascotMockState.attendanceSeq >= 4) {
      return json({
        memberId: mascotMockState.memberId,
        isChecked: false,
        attendanceSeq: 4,
      });
    }

    mascotMockState.attendanceSeq += 1;

    if (mascotMockState.attendanceSeq >= 3) {
      mascotMockState.popcorn.popcorn += 1;
    }

    return json({
      memberId: mascotMockState.memberId,
      isChecked: true,
      attendanceSeq: mascotMockState.attendanceSeq,
    });
  }

  if (request.method === 'GET' && /^\/mashong\/[^/]+\/popcorn$/.test(path)) {
    return json(mascotMockState.popcorn);
  }

  if (request.method === 'POST' && /^\/mashong\/[^/]+\/popcorn$/.test(path)) {
    const body = await readJson<Pick<FeedPopcornRequestDto, 'popcorn'>>(
      request,
    );
    const popcorn = Math.max(0, body.popcorn ?? 0);
    const consumed = Math.min(popcorn, mascotMockState.popcorn.popcorn);

    mascotMockState.popcorn.popcorn -= consumed;
    mascotMockState.mashong.accumulatedPopcorn += consumed;
    mascotMockState.mashong.lastPopcorn = Math.max(
      mascotMockState.mashong.goalPopcorn -
        mascotMockState.mashong.accumulatedPopcorn,
      0,
    );

    if (mascotMockState.mashong.lastPopcorn === 0) {
      mascotMockState.mashong.level = Math.min(
        mascotMockState.mashong.level + 1,
        10,
      );
      mascotMockState.mashong.accumulatedPopcorn = 0;
      mascotMockState.mashong.goalPopcorn =
        mascotMockState.mashong.level >= 10 ? 0 : 500;
      mascotMockState.mashong.lastPopcorn =
        mascotMockState.mashong.level >= 10 ? 0 : 500;
    }

    return json({});
  }

  const mashongMatch = path.match(/^\/mashong\/([^/]+)$/);

  if (request.method === 'GET' && mashongMatch) {
    const [, platform] = mashongMatch;

    if (platform !== mascotMockState.mashong.platform) {
      return errorJson(
        {
          code: 'MASHONG_NOT_FOUND',
          message: '해당 매숑이를 찾을 수 없습니다.',
        },
        404,
      );
    }

    return json(mascotMockState.mashong);
  }

  return undefined;
}

async function resolveCarrot(request: Request, _url: URL, path: string) {
  if (request.method === 'GET' && path === '/danggns/rounds') {
    return json(danggnRoundsMockResponse);
  }

  const roundMatch = path.match(/^\/danggns\/rounds\/(\d+)$/);

  if (request.method === 'GET' && roundMatch) {
    const roundId = Number(roundMatch[1]);

    if (!isKnownDanggnRound(roundId)) {
      return errorJson(
        {
          code: 'ROUND_NOT_FOUND',
          message: '해당 회차 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    return json(danggnRoundMockState);
  }

  if (request.method === 'POST' && path === '/danggns/fevers') {
    const body = await readJson<CreateDanggnFeverRequestDto>(request);

    if (!isKnownDanggnRound(body.roundId)) {
      return errorJson(
        {
          code: 'ROUND_NOT_FOUND',
          message: '해당 회차 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    danggnFeverRequestCount += 1;

    return json({
      isFeverAllowed: danggnFeverRequestCount % 2 === 0,
      remainingCooltime: 0,
    });
  }

  if (request.method === 'POST' && path === '/danggns/shakes') {
    const body = await readJson<CreateDanggnShakeRequestDto>(request);

    if (!isKnownDanggnRound(body.roundId)) {
      return errorJson(
        {
          code: 'ROUND_NOT_FOUND',
          message: '해당 회차 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    const shakeCount = body.shakeCount ?? 0;

    if (shakeCount <= 0 || shakeCount > 10_000) {
      return errorJson(
        {
          code: 'ABNORMAL_SHAKE_COUNT',
          message: '비정상적인 흔들기 횟수가 감지되었습니다.',
        },
        400,
      );
    }

    const isFeverApplied = Boolean(body.isFever);
    const appliedScore = shakeCount * (isFeverApplied ? 2 : 1);

    danggnRoundMockState.meta.myScore =
      (danggnRoundMockState.meta.myScore ?? 0) + appliedScore;
    danggnRoundMockState.meta.myTeamScore =
      (danggnRoundMockState.meta.myTeamScore ?? 0) + appliedScore;
    danggnRoundMockState.serverTime = body.sentAt ?? new Date().toISOString();

    return json({
      appliedScore,
      currentRoundScore: danggnRoundMockState.meta.myScore,
      currentCrewScore: danggnRoundMockState.meta.myTeamScore,
      isFeverApplied,
    });
  }

  return undefined;
}

function resolveMyPage(request: Request, url: URL, path: string) {
  if (request.method === 'GET' && path === '/me/score-histories') {
    const generationNumber = url.searchParams.get('generationNumber');

    if (
      generationNumber &&
      Number(generationNumber) !==
        mypageScoreHistoriesMockResponse.generation.number
    ) {
      return errorJson(
        {
          code: 'MEMBER_NOT_FOUND',
          message: '회원 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    return json(mypageScoreHistoriesMockResponse);
  }

  if (request.method === 'GET' && path === '/me') {
    return json(mypageMeMockResponse);
  }

  return undefined;
}

function resolveSeminar(request: Request, _url: URL, path: string) {
  if (request.method === 'GET' && path === '/seminars/weekly') {
    return json(weeklySeminarMockResponse);
  }

  if (request.method === 'GET' && path === '/seminars') {
    return json(seminarsMockResponse);
  }

  const platformMembersMatch = path.match(
    /^\/seminars\/([^/]+)\/attendance\/platforms\/([^/]+)$/,
  );

  if (request.method === 'GET' && platformMembersMatch) {
    const [, seminarId, platformId] = platformMembersMatch;
    const detail = getSeminarDetail(seminarId);
    const platformDetail = attendancePlatformMembersMockResponse[platformId];

    if (!detail) {
      return errorJson(
        {
          code: 'SEMINAR_NOT_FOUND',
          message: '세미나 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    if (!platformDetail) {
      return errorJson(
        {
          code: 'PLATFORM_NOT_FOUND',
          message: '플랫폼 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    return json({
      ...platformDetail,
      seminarId: detail.seminarId,
    });
  }

  const platformsMatch = path.match(
    /^\/seminars\/([^/]+)\/attendance\/platforms$/,
  );

  if (request.method === 'GET' && platformsMatch) {
    const [, seminarId] = platformsMatch;
    const detail = getSeminarDetail(seminarId);

    if (!detail) {
      return errorJson(
        {
          code: 'SEMINAR_NOT_FOUND',
          message: '세미나 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    return json({
      ...attendancePlatformsMockResponse,
      seminarId: detail.seminarId,
      title: detail.title,
    });
  }

  const detailMatch = path.match(/^\/seminars\/([^/]+)$/);

  if (request.method === 'GET' && detailMatch) {
    const [, seminarId] = detailMatch;
    const detail = getSeminarDetail(seminarId);

    if (!detail) {
      return errorJson(
        {
          code: 'SEMINAR_NOT_FOUND',
          message: '세미나 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    return json(detail);
  }

  return undefined;
}

const resolvers: MockResolver[] = [
  resolveAuth,
  resolveMascot,
  resolveCarrot,
  resolveMyPage,
  resolveSeminar,
];

async function resolveMockRequest(request: Request) {
  const url = new URL(request.url, window.location.origin);
  const path = normalizePath(url);

  for (const resolver of resolvers) {
    const response = await resolver(request, url, path);

    if (response) {
      return response;
    }
  }

  return undefined;
}

function createMockRequest(input: RequestInfo | URL, init?: RequestInit) {
  if (input instanceof Request) {
    return new Request(input, init);
  }

  return new Request(new URL(input.toString(), window.location.href), init);
}

export function installNativeMockAdapter() {
  if (installed) {
    return;
  }

  installed = true;

  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input, init) => {
    const request = createMockRequest(input, init);
    const mockResponse = await resolveMockRequest(request);

    if (mockResponse) {
      return mockResponse;
    }

    console.warn(
      `[Mock Adapter] Unhandled request: ${request.method} ${request.url}`,
    );

    return originalFetch(input, init);
  };

  console.info('[Mock Adapter] Fetch mocking enabled.');
}
