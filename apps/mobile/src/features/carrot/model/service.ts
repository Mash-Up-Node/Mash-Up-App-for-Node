import type { CarrotRankingSnapshot } from '../../../app/types';
import { carrotApi } from '../api/client';
import type { CreateDanggnShakeResponseDto } from '../api/contracts';
import { mapCarrotRankingSnapshot } from './mappers';

export type FetchCurrentDanggnRoundResult = {
  roundId: number;
  snapshot: CarrotRankingSnapshot;
};

export async function fetchCurrentDanggnRound(): Promise<FetchCurrentDanggnRoundResult> {
  const roundsResponse = await carrotApi.getRounds();
  const currentRound =
    roundsResponse.data.find((round) => round.status === 'IN_PROGRESS') ??
    roundsResponse.data[0];

  if (!currentRound) {
    throw new Error('Danggn round is required.');
  }

  const roundResponse = await carrotApi.getRound({
    roundId: currentRound.roundId,
  });

  return {
    roundId: currentRound.roundId,
    snapshot: mapCarrotRankingSnapshot(roundResponse.data),
  };
}

export async function refreshDanggnRound(
  roundId: number,
): Promise<CarrotRankingSnapshot> {
  const roundResponse = await carrotApi.getRound({ roundId });

  return mapCarrotRankingSnapshot(roundResponse.data);
}

export async function requestDanggnFever(roundId: number) {
  const feverResponse = await carrotApi.requestFever({ roundId });

  return feverResponse.data;
}

export async function submitDanggnShakeBatch(request: {
  roundId: number;
  shakeCount: number;
  isFever: boolean;
}): Promise<CreateDanggnShakeResponseDto> {
  const shakeResponse = await carrotApi.shake({
    roundId: request.roundId,
    shakeCount: request.shakeCount,
    isFever: request.isFever,
    sentAt: new Date().toISOString(),
  });

  return shakeResponse.data;
}
