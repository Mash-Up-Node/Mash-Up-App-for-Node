import { createSignal, onMount } from 'solid-js';
import type { CarrotTab } from '../../app/types';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import {
  fetchCurrentDanggnRound,
  refreshDanggnRound,
} from '../../features/carrot/model/service';
import { useDanggnShakeBatch } from '../../features/carrot/model/useDanggnShakeBatch';
import { carrotRankingSnapshot } from '../../shared/mocks/demo-data';
import { CarrotPage } from './CarrotPage';

export function CarrotRoute() {
  const goBack = useBackNavigation(routes.more);
  const { showFlash } = useAppServices();
  const [carrotTab, setCarrotTab] = createSignal<CarrotTab>('crew');
  const [roundId, setRoundId] = createSignal<number>();
  const [snapshot, setSnapshot] = createSignal(carrotRankingSnapshot);

  const refreshRound = async (targetRoundId = roundId()) => {
    if (!targetRoundId) {
      return;
    }

    setSnapshot(await refreshDanggnRound(targetRoundId));
  };

  const shakeBatch = useDanggnShakeBatch({
    getRoundId: roundId,
    showFlash,
    onBatchApplied: async (result, context) => {
      await refreshRound();
      showFlash(
        result.isFeverApplied ? 'success' : 'info',
        context.isFever
          ? `피버 점수 +${result.appliedScore}`
          : `당근 점수 +${result.appliedScore}`,
      );
    },
  });

  onMount(() => {
    void fetchCurrentDanggnRound()
      .then((result) => {
        setRoundId(result.roundId);
        setSnapshot(result.snapshot);
      })
      .catch(() => {
        showFlash('error', '당근 랭킹을 불러오지 못했어요.');
      });
  });

  return (
    <CarrotPage
      snapshot={snapshot()}
      tab={carrotTab()}
      onBack={goBack}
      onTabChange={setCarrotTab}
      onShake={shakeBatch.registerShake}
      isFeverActive={shakeBatch.isFeverActive()}
      feverCountdown={shakeBatch.feverCountdown()}
      isShakeSubmitting={shakeBatch.isSubmitting()}
    />
  );
}
