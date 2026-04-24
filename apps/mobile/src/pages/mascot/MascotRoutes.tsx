import type { Location, RouteSectionProps } from '@solidjs/router';
import { useLocation, useNavigate } from '@solidjs/router';
import {
  type JSX,
  createContext,
  createEffect,
  on,
  useContext,
} from 'solid-js';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import { useMascotFeature } from '../../features/mascot/model/useMascotFeature';
import { MascotMissionPage } from './MascotMissionPage';
import { MascotPage } from './MascotPage';

type MascotRouteState = {
  openAttendance?: boolean;
};

type MascotController = ReturnType<typeof useMascotFeature>;

const MascotContext = createContext<MascotController>();

function useMascotController() {
  const controller = useContext(MascotContext);

  if (!controller) {
    throw new Error('useMascotController must be used within MascotRoutes');
  }

  return controller;
}

function shouldOpenAttendance(location: Location<MascotRouteState>) {
  return Boolean(location.state?.openAttendance);
}

export function MascotRoutes(props: RouteSectionProps) {
  const navigate = useNavigate();
  const { showFlash, scrollToTop } = useAppServices();
  const mascot = useMascotFeature({
    showFlash,
    openMissionPage: () => navigate(routes.mascotMission),
    scrollToTop,
  });

  return (
    <MascotContext.Provider value={mascot}>
      {props.children as JSX.Element}
    </MascotContext.Provider>
  );
}

export function MascotHomeRoute() {
  const location = useLocation<MascotRouteState>();
  const navigate = useNavigate();
  const mascot = useMascotController();
  const goBack = useBackNavigation(routes.more);
  const { showFlash } = useAppServices();

  createEffect(
    on(
      () => shouldOpenAttendance(location),
      (openAttendance) => {
        if (openAttendance) {
          mascot.openAttendance();
          navigate(routes.mascot, { replace: true, state: {} });
          void mascot.refreshHome().catch(() => {
            showFlash('error', '매숑이 정보를 불러오지 못했어요.');
          });
        }
      },
    ),
  );

  return (
    <MascotPage
      snapshot={mascot.snapshot()}
      attendanceOpen={mascot.attendanceOpen()}
      onBack={goBack}
      onOpenAttendance={mascot.openAttendance}
      onConfirmAttendance={mascot.confirmAttendance}
      onCloseAttendance={mascot.closeAttendance}
      onOpenMission={mascot.openMissionPage}
      onFeed={mascot.feedMascot}
      onTapMascot={mascot.tapMascot}
    />
  );
}

export function MascotMissionRoute() {
  const navigate = useNavigate();
  const mascot = useMascotController();
  const goBack = useBackNavigation(routes.mascot);
  const { showFlash } = useAppServices();

  return (
    <MascotMissionPage
      snapshot={mascot.snapshot()}
      surpriseMission={mascot.surpriseMission()}
      groups={mascot.missionGroups()}
      rewardPopup={mascot.rewardPopup()}
      onBack={goBack}
      onOpenCarrot={() => navigate(routes.carrot)}
      onOpenPolicy={() =>
        showFlash(
          'info',
          '미션 정책 링크는 다음 단계에서 실제 문서와 연결할게요.',
        )
      }
      onSelectMission={mascot.openMissionReward}
      onCloseRewardPopup={mascot.closeRewardPopup}
      onConfirmRewardPopup={mascot.confirmRewardPopup}
    />
  );
}
