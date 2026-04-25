import { HttpResponse, http } from 'msw';
import type {
  ApiErrorResponseDto,
  ApiResponseDto,
} from '../../shared/api/contracts';
import {
  attendancePlatformMembersMockResponse,
  attendancePlatformsMockResponse,
  seminarDetailsMockResponse,
  seminarsMockResponse,
  weeklySeminarMockResponse,
} from '../fixtures/seminar';

const json = <TData>(data: TData) =>
  HttpResponse.json<ApiResponseDto<TData>>({ data });

const errorJson = (body: ApiErrorResponseDto, status: number) =>
  HttpResponse.json(body, { status });

function getSeminarDetail(seminarId: string) {
  return seminarDetailsMockResponse[seminarId] ?? null;
}

export const seminarHandlers = [
  http.get('*/seminars/weekly', () => json(weeklySeminarMockResponse)),

  http.get('*/seminars', () => json(seminarsMockResponse)),

  http.get('*/seminars/:seminarId/attendance/platforms', ({ params }) => {
    const detail = getSeminarDetail(String(params.seminarId));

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
  }),

  http.get(
    '*/seminars/:seminarId/attendance/platforms/:platformId',
    ({ params }) => {
      const detail = getSeminarDetail(String(params.seminarId));
      const platformId = String(params.platformId);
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
    },
  ),

  http.get('*/seminars/:seminarId', ({ params }) => {
    const detail = getSeminarDetail(String(params.seminarId));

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
  }),
];
