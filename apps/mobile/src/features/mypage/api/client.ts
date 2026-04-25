import type { ApiResponseDto } from '../../../shared/api/contracts';
import { apiPath, http } from '../../../shared/api/http';
import type {
  GetMeRequestDto,
  GetMeResponseDto,
  GetScoreHistoriesRequestDto,
  GetScoreHistoriesResponseDto,
} from './contracts';

export const mypageApi = {
  getMe(_request: GetMeRequestDto = {}) {
    return http.get(apiPath('me')).json<ApiResponseDto<GetMeResponseDto>>();
  },

  getScoreHistories(request: GetScoreHistoriesRequestDto = {}) {
    return http
      .get(apiPath('me/score-histories'), {
        searchParams:
          request.generationNumber == null
            ? undefined
            : { generationNumber: String(request.generationNumber) },
      })
      .json<ApiResponseDto<GetScoreHistoriesResponseDto>>();
  },
};
