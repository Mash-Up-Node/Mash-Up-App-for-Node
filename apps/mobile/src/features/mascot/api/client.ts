import { apiPath, http } from '../../../shared/api/http';
import type { ApiResponseDto } from '../../../shared/api/contracts';
import type {
  CheckAttendanceRequestDto,
  CheckAttendanceResponseDto,
  ClaimMissionRequestDto,
  ClaimMissionResponseDto,
  FeedPopcornRequestDto,
  FeedPopcornResponseDto,
  GetMashongRequestDto,
  GetMashongResponseDto,
  GetMissionsRequestDto,
  GetMissionsResponseDto,
  GetPopcornRequestDto,
  GetPopcornResponseDto,
} from './contracts';

export const mascotApi = {
  getMashong(request: GetMashongRequestDto) {
    return http
      .get(apiPath(`mashong/${request.platform}`))
      .json<ApiResponseDto<GetMashongResponseDto>>();
  },

  checkAttendance(_request: CheckAttendanceRequestDto = {}) {
    return http
      .post(apiPath('mashong/attendance'))
      .json<ApiResponseDto<CheckAttendanceResponseDto>>();
  },

  getPopcorn(request: GetPopcornRequestDto) {
    return http
      .get(apiPath(`mashong/${request.mashongId}/popcorn`))
      .json<ApiResponseDto<GetPopcornResponseDto>>();
  },

  feedPopcorn(request: FeedPopcornRequestDto) {
    const body = {
      popcorn: request.popcorn,
    } satisfies Pick<FeedPopcornRequestDto, 'popcorn'>;

    return http
      .post(apiPath(`mashong/${request.mashongId}/popcorn`), {
        json: body,
      })
      .json<ApiResponseDto<FeedPopcornResponseDto>>();
  },

  getMissions(_request: GetMissionsRequestDto = {}) {
    return http
      .get(apiPath('mashong/mission'))
      .json<ApiResponseDto<GetMissionsResponseDto>>();
  },

  claimMission(request: ClaimMissionRequestDto) {
    return http
      .post(apiPath('mashong/mission'), {
        json: request,
      })
      .json<ApiResponseDto<ClaimMissionResponseDto>>();
  },
};
