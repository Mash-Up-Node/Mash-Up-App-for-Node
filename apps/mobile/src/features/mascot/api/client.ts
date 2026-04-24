import { apiPath, http } from '../../../shared/api/http';
import type {
  ApiResponseDto,
  CheckAttendanceResponseDto,
  ClaimMissionRequestDto,
  ClaimMissionResponseDto,
  FeedPopcornRequestDto,
  FeedPopcornResponseDto,
  GetMashongRequestDto,
  GetMashongResponseDto,
  GetMissionsResponseDto,
  GetPopcornResponseDto,
} from './contracts';

export const mascotApi = {
  getMashong(platform: GetMashongRequestDto['platform']) {
    return http
      .get(apiPath(`mashong/${platform}`))
      .json<ApiResponseDto<GetMashongResponseDto>>();
  },

  checkAttendance() {
    return http
      .post(apiPath('mashong/attendance'))
      .json<ApiResponseDto<CheckAttendanceResponseDto>>();
  },

  getPopcorn(mashongId: number) {
    return http
      .get(apiPath(`mashong/${mashongId}/popcorn`))
      .json<ApiResponseDto<GetPopcornResponseDto>>();
  },

  feedPopcorn(mashongId: number, popcorn: number) {
    const body: FeedPopcornRequestDto = { popcorn };

    return http
      .post(apiPath(`mashong/${mashongId}/popcorn`), {
        json: body,
      })
      .json<ApiResponseDto<FeedPopcornResponseDto>>();
  },

  getMissions() {
    return http
      .get(apiPath('mashong/mission'))
      .json<ApiResponseDto<GetMissionsResponseDto>>();
  },

  claimMission(missionId: number) {
    const body: ClaimMissionRequestDto = { missionId };

    return http
      .post(apiPath('mashong/misson'), {
        json: body,
      })
      .json<ApiResponseDto<ClaimMissionResponseDto>>();
  },
};
