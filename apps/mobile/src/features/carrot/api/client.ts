import type { ApiResponseDto } from '../../../shared/api/contracts';
import { apiPath, http } from '../../../shared/api/http';
import type {
  CreateDanggnFeverRequestDto,
  CreateDanggnFeverResponseDto,
  CreateDanggnShakeRequestDto,
  CreateDanggnShakeResponseDto,
  GetDanggnRoundRequestDto,
  GetDanggnRoundResponseDto,
  GetDanggnRoundsRequestDto,
  GetDanggnRoundsResponseDto,
} from './contracts';

export const carrotApi = {
  getRounds(_request: GetDanggnRoundsRequestDto = {}) {
    return http
      .get(apiPath('danggns/rounds'))
      .json<ApiResponseDto<GetDanggnRoundsResponseDto>>();
  },

  getRound(request: GetDanggnRoundRequestDto) {
    return http
      .get(apiPath(`danggns/rounds/${request.roundId}`))
      .json<ApiResponseDto<GetDanggnRoundResponseDto>>();
  },

  shake(request: CreateDanggnShakeRequestDto) {
    return http
      .post(apiPath('danggns/shakes'), {
        json: request,
      })
      .json<ApiResponseDto<CreateDanggnShakeResponseDto>>();
  },

  requestFever(request: CreateDanggnFeverRequestDto) {
    return http
      .post(apiPath('danggns/fevers'), {
        json: request,
      })
      .json<ApiResponseDto<CreateDanggnFeverResponseDto>>();
  },
};
