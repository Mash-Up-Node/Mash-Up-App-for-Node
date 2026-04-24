import { createSignal } from 'solid-js';
import type { CarrotTab } from '../../app/types';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { carrotRankingSnapshot } from '../../shared/mocks/demo-data';
import { CarrotPage } from './CarrotPage';

export function CarrotRoute() {
  const goBack = useBackNavigation(routes.more);
  const [carrotTab, setCarrotTab] = createSignal<CarrotTab>('crew');

  return (
    <CarrotPage
      snapshot={carrotRankingSnapshot}
      tab={carrotTab()}
      onBack={goBack}
      onTabChange={setCarrotTab}
    />
  );
}
