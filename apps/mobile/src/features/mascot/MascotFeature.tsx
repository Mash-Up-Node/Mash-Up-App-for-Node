import { Match, Switch, createEffect, on } from 'solid-js';
import type { FlashTone } from '../../app/types';
import { MascotMissionPage } from '../../pages/mascot/MascotMissionPage';
import { MascotPage } from '../../pages/mascot/MascotPage';
import { useMascotFeature } from './model/useMascotFeature';

export type MascotFeaturePage = 'home' | 'mission';

type MascotFeatureProps = {
  page: MascotFeaturePage;
  attendanceEntryKey: number;
  onBack: () => void;
  onOpenMission: () => void;
  onOpenCarrot: () => void;
  onOpenPolicy: () => void;
  showFlash: (tone: FlashTone, text: string) => void;
  scrollToTop: () => void;
};

export function MascotFeature(props: MascotFeatureProps) {
  const mascot = useMascotFeature({
    showFlash: props.showFlash,
    openMissionPage: props.onOpenMission,
    scrollToTop: props.scrollToTop,
  });

  createEffect(
    on(
      () => props.attendanceEntryKey,
      (entryKey) => {
        if (entryKey > 0) {
          mascot.openAttendance();
          void mascot.refreshHome().catch(() => {
            props.showFlash('error', '매숑이 정보를 불러오지 못했어요.');
          });
        }
      },
    ),
  );

  return (
    <Switch>
      <Match when={props.page === 'home'}>
        <MascotPage
          snapshot={mascot.snapshot()}
          attendanceOpen={mascot.attendanceOpen()}
          onBack={props.onBack}
          onOpenAttendance={mascot.openAttendance}
          onConfirmAttendance={mascot.confirmAttendance}
          onCloseAttendance={mascot.closeAttendance}
          onOpenMission={mascot.openMissionPage}
          onFeed={mascot.feedMascot}
          onTapMascot={mascot.tapMascot}
        />
      </Match>

      <Match when={props.page === 'mission'}>
        <MascotMissionPage
          snapshot={mascot.snapshot()}
          surpriseMission={mascot.surpriseMission()}
          groups={mascot.missionGroups()}
          rewardPopup={mascot.rewardPopup()}
          onBack={props.onBack}
          onOpenCarrot={props.onOpenCarrot}
          onOpenPolicy={props.onOpenPolicy}
          onSelectMission={mascot.openMissionReward}
          onCloseRewardPopup={mascot.closeRewardPopup}
          onConfirmRewardPopup={mascot.confirmRewardPopup}
        />
      </Match>
    </Switch>
  );
}
