import { createSignal, onMount } from 'solid-js';
import type { CarrotTab } from '../../app/types';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import {
  fetchCurrentDanggnRound,
  refreshDanggnRound,
  shakeDanggn,
} from '../../features/carrot/model/service';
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

  const handleShake = async () => {
    const currentRoundId = roundId();

    if (!currentRoundId) {
      return;
    }

    try {
      const result = await shakeDanggn(currentRoundId);
      await refreshRound(currentRoundId);
      showFlash('success', `당근 점수 +${result.appliedScore}`);
    } catch {
      showFlash('error', '당근 흔들기에 실패했어요.');
    }
  };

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
      onShake={handleShake}
    />
  );
}
