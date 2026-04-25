import { HttpResponse, http } from 'msw';
import type {
  CreateDanggnFeverRequestDto,
  CreateDanggnShakeRequestDto,
} from '../../features/carrot/api/contracts';
import type {
  ApiErrorResponseDto,
  ApiResponseDto,
} from '../../shared/api/contracts';
import {
  danggnRoundMockState,
  danggnRoundsMockResponse,
} from '../fixtures/carrot';

const json = <TData>(data: TData) =>
  HttpResponse.json<ApiResponseDto<TData>>({ data });

const errorJson = (body: ApiErrorResponseDto, status: number) =>
  HttpResponse.json(body, { status });

function isKnownRound(roundId: number | undefined) {
  return danggnRoundsMockResponse.some((round) => round.roundId === roundId);
}

let feverRequestCount = 0;

export const carrotHandlers = [
  http.get('*/danggns/rounds', () => json(danggnRoundsMockResponse)),

  http.get('*/danggns/rounds/:roundId', ({ params }) => {
    const roundId = Number(params.roundId);

    if (!isKnownRound(roundId)) {
      return errorJson(
        {
          code: 'ROUND_NOT_FOUND',
          message: '해당 회차 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    return json(danggnRoundMockState);
  }),

  http.post('*/danggns/fevers', async ({ request }) => {
    const body = (await request.json()) as Partial<CreateDanggnFeverRequestDto>;

    if (!isKnownRound(body.roundId)) {
      return errorJson(
        {
          code: 'ROUND_NOT_FOUND',
          message: '해당 회차 정보를 찾을 수 없습니다.',
        },
        404,
      );
    }

    feverRequestCount += 1;

    return json({
      isFeverAllowed: feverRequestCount % 2 === 0,
      remainingCooltime: 0,
    });
  }),

  http.post('*/danggns/shakes', async ({ request }) => {
    const body = (await request.json()) as Partial<CreateDanggnShakeRequestDto>;

    if (!isKnownRound(body.roundId)) {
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
  }),
];
