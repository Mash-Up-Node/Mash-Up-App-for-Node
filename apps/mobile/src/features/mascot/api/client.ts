import { apiPath, http } from '../../../shared/api/http';
import type {
  ApiEnvelope,
  AttendanceDto,
  MashongDto,
  MashongPlatformDto,
  MissionsDto,
  PopcornDto,
} from './contracts';

const EMPTY_BODY = {} as Record<string, never>;

export const mascotApi = {
  getMashong(platform: MashongPlatformDto) {
    return http
      .get(apiPath(`mashong/${platform}`))
      .json<ApiEnvelope<MashongDto>>();
  },

  checkAttendance() {
    return http
      .post(apiPath('mashong/attendance'))
      .json<ApiEnvelope<AttendanceDto>>();
  },

  getPopcorn(mashongId: number) {
    return http
      .get(apiPath(`mashong/${mashongId}/popcorn`))
      .json<ApiEnvelope<PopcornDto>>();
  },

  feedPopcorn(mashongId: number, popcorn: number) {
    return http
      .post(apiPath(`mashong/${mashongId}/popcorn`), {
        json: { popcorn },
      })
      .json<ApiEnvelope<typeof EMPTY_BODY>>();
  },

  getMissions() {
    return http
      .get(apiPath('mashong/mission'))
      .json<ApiEnvelope<MissionsDto>>();
  },

  claimMission(missionId: number) {
    return http
      .post(apiPath('mashong/misson'), {
        json: { missionId },
      })
      .json<ApiEnvelope<typeof EMPTY_BODY>>();
  },
};
