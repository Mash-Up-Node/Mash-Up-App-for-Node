import type { CarrotRankingSnapshot } from '../../../app/types';
import { carrotApi } from '../api/client';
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

export async function shakeDanggn(roundId: number) {
  const feverResponse = await carrotApi
    .requestFever({ roundId })
    .then((response) => response.data)
    .catch(() => ({ isFeverAllowed: false, remainingCooltime: 0 }));

  const shakeResponse = await carrotApi.shake({
    roundId,
    shakeCount: feverResponse.isFeverAllowed ? 2 : 1,
    isFever: feverResponse.isFeverAllowed,
    sentAt: new Date().toISOString(),
  });

  return shakeResponse.data;
}
