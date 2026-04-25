import { HttpResponse, http } from 'msw';
import type {
  ApiErrorResponseDto,
  ApiResponseDto,
} from '../../shared/api/contracts';
import type {
  ClaimMissionRequestDto,
  FeedPopcornRequestDto,
} from '../../features/mascot/api/contracts';
import { mascotMockState } from '../fixtures/mascot';

const json = <TData>(data: TData) =>
  HttpResponse.json<ApiResponseDto<TData>>({ data });

const errorJson = (body: ApiErrorResponseDto, status: number) =>
  HttpResponse.json(body, { status });

export const mascotHandlers = [
  http.get('*/mashong/mission', () =>
    json({
      missions: mascotMockState.missions,
    }),
  ),

  http.post('*/mashong/mission', async ({ request }) => {
    const body = (await request.json()) as Partial<ClaimMissionRequestDto>;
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
  }),

  http.post('*/mashong/attendance', () => {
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
  }),

  http.get('*/mashong/:id/popcorn', () => json(mascotMockState.popcorn)),

  http.post('*/mashong/:id/popcorn', async ({ request }) => {
    const body = (await request.json()) as Partial<
      Pick<FeedPopcornRequestDto, 'popcorn'>
    >;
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
  }),

  http.get('*/mashong/:platform', ({ params }) => {
    if (params.platform !== mascotMockState.mashong.platform) {
      return errorJson(
        {
          code: 'MASHONG_NOT_FOUND',
          message: '해당 매숑이를 찾을 수 없습니다.',
        },
        404,
      );
    }

    return json(mascotMockState.mashong);
  }),
];
