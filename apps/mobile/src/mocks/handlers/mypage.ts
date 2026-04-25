import { HttpResponse, http } from 'msw';
import type {
  ApiErrorResponseDto,
  ApiResponseDto,
} from '../../shared/api/contracts';
import {
  mypageMeMockResponse,
  mypageScoreHistoriesMockResponse,
} from '../fixtures/mypage';

const json = <TData>(data: TData) =>
  HttpResponse.json<ApiResponseDto<TData>>({ data });

const errorJson = (body: ApiErrorResponseDto, status: number) =>
  HttpResponse.json(body, { status });

export const mypageHandlers = [
  http.get('*/me', () => json(mypageMeMockResponse)),

  http.get('*/me/score-histories', ({ request }) => {
    const url = new URL(request.url);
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
  }),
];
