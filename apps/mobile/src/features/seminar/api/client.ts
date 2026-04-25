import type { ApiResponseDto } from '../../../shared/api/contracts';
import { apiPath, http } from '../../../shared/api/http';
import type {
  GetAttendancePlatformMembersRequestDto,
  GetAttendancePlatformMembersResponseDto,
  GetAttendancePlatformsRequestDto,
  GetAttendancePlatformsResponseDto,
  GetSeminarDetailRequestDto,
  GetSeminarDetailResponseDto,
  GetSeminarsRequestDto,
  GetSeminarsResponseDto,
  GetWeeklySeminarRequestDto,
  GetWeeklySeminarResponseDto,
} from './contracts';

export const seminarApi = {
  getWeekly(_request: GetWeeklySeminarRequestDto = {}) {
    return http
      .get(apiPath('seminars/weekly'))
      .json<ApiResponseDto<GetWeeklySeminarResponseDto>>();
  },

  getSeminars(_request: GetSeminarsRequestDto = {}) {
    return http
      .get(apiPath('seminars'))
      .json<ApiResponseDto<GetSeminarsResponseDto>>();
  },

  getSeminarDetail(request: GetSeminarDetailRequestDto) {
    return http
      .get(apiPath(`seminars/${request.seminarId}`))
      .json<ApiResponseDto<GetSeminarDetailResponseDto>>();
  },

  getAttendancePlatforms(request: GetAttendancePlatformsRequestDto) {
    return http
      .get(apiPath(`seminars/${request.seminarId}/attendance/platforms`))
      .json<ApiResponseDto<GetAttendancePlatformsResponseDto>>();
  },

  getAttendancePlatformMembers(
    request: GetAttendancePlatformMembersRequestDto,
  ) {
    return http
      .get(
        apiPath(
          `seminars/${request.seminarId}/attendance/platforms/${request.platformId}`,
        ),
      )
      .json<ApiResponseDto<GetAttendancePlatformMembersResponseDto>>();
  },
};
