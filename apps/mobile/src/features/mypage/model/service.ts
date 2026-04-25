import type { ActivityEntry, MyPageSnapshot } from '../../../app/types';
import { mypageApi } from '../api/client';
import { mapMyPageSnapshot, mapScoreHistories } from './mappers';

export type FetchMyPageResult = {
  snapshot: MyPageSnapshot;
  history: ActivityEntry[];
};

export async function fetchMyPage(): Promise<FetchMyPageResult> {
  function wait(ms: number) {
    return new Promise<void>((resolve) => {
      setTimeout(resolve, ms);
    });
  }
  await wait(1000);
  const profileResponse = await mypageApi.getMe();
  const profile = profileResponse.data;
  const historyResponse = await mypageApi.getScoreHistories({
    generationNumber: profile.currentGeneration.number,
  });

  return {
    snapshot: mapMyPageSnapshot(profile),
    history: mapScoreHistories(historyResponse.data),
  };
}
