import { useNavigate, useParams, useSearchParams } from '@solidjs/router';
import {
  Match,
  Switch,
  createEffect,
  createMemo,
  createSignal,
  onMount,
} from 'solid-js';
import type {
  ScheduleDetail,
  ScheduleGroup,
  ScheduleTab,
  WeeklyScheduleCard,
} from '../../app/types';
import { routes } from '../../app/navigation/routes';
import {
  getRouteErrorMessage,
  routeError,
  routeLoading,
  routeSuccess,
  type RouteLoadState,
} from '../../app/navigation/route-state';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import {
  fetchScheduleDetail,
  fetchSeminarHome,
} from '../../features/seminar/model/service';
import { scheduleMascotFeedingReminder } from '../../shared/native/notifications';
import { RouteStatusPage } from '../../shared/ui/route-status/RouteStatusPage';
import { ScheduleDetailPage } from './ScheduleDetailPage';
import { SeminarPage } from './SeminarPage';

type SeminarSearchParams = {
  tab?: ScheduleTab;
};

type SeminarHomeData = {
  daysUntilNextSeminar: number;
  weeklySchedule: WeeklyScheduleCard | null;
  scheduleGroups: ScheduleGroup[];
};

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const input = document.createElement('textarea');
  input.value = value;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.append(input);
  input.select();
  document.execCommand('copy');
  document.body.removeChild(input);
}

export function SeminarRoute() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] =
    useSearchParams<SeminarSearchParams>();
  const { showFlash } = useAppServices();
  const [homeState, setHomeState] =
    createSignal<RouteLoadState<SeminarHomeData>>(
      routeLoading<SeminarHomeData>(),
    );

  const tab = createMemo<ScheduleTab>(() =>
    searchParams.tab === 'all' ? 'all' : 'week',
  );
  const homeData = createMemo(() => {
    const state = homeState();

    return state.status === 'success' ? state.data : null;
  });

  const scheduleReminder = async () => {
    showFlash('info', '알림 권한과 기기 설정을 확인하는 중이에요.');

    const result = await scheduleMascotFeedingReminder();

    showFlash(result.ok ? 'success' : 'error', result.message);
  };

  const openScheduleDetail = (scheduleId: string) => {
    navigate(routes.scheduleDetail(scheduleId));
  };

  const loadSeminarHome = () => {
    setHomeState(routeLoading<SeminarHomeData>());

    void fetchSeminarHome()
      .then((result) => {
        setHomeState(routeSuccess(result));
      })
      .catch(() => {
        setHomeState(
          routeError<SeminarHomeData>(
            '잠시 후 다시 시도하거나 네트워크 상태를 확인해주세요.',
          ),
        );
        showFlash('error', '세미나 일정을 불러오지 못했어요.');
      });
  };

  onMount(() => {
    loadSeminarHome();
  });

  return (
    <Switch>
      <Match when={homeState().status === 'loading'}>
        <RouteStatusPage isLoading />
      </Match>
      <Match when={homeState().status === 'error'}>
        <RouteStatusPage
          title="세미나 일정을 불러오지 못했어요"
          message={getRouteErrorMessage(
            homeState(),
            '잠시 후 다시 시도해주세요.',
          )}
          actionLabel="다시 불러오기"
          onAction={loadSeminarHome}
        />
      </Match>
      <Match when={homeData()}>
        {(data) => (
          <SeminarPage
            tab={tab()}
            daysUntilNextSeminar={data().daysUntilNextSeminar}
            weeklySchedule={data().weeklySchedule}
            scheduleGroups={data().scheduleGroups}
            onTabChange={(nextTab) =>
              setSearchParams(
                { tab: nextTab === 'week' ? null : nextTab },
                { replace: true, scroll: false },
              )
            }
            onOpenMore={() => navigate(routes.more)}
            onFeedMascot={scheduleReminder}
            onOpenScheduleDetail={openScheduleDetail}
          />
        )}
      </Match>
    </Switch>
  );
}

export function ScheduleDetailRoute() {
  const params = useParams<{ scheduleId: string }>();
  const navigate = useNavigate();
  const goBack = useBackNavigation(routes.seminar);
  const { showFlash } = useAppServices();

  const [detailState, setDetailState] =
    createSignal<RouteLoadState<ScheduleDetail>>(
      routeLoading<ScheduleDetail>(),
    );
  const detail = createMemo(() => {
    const state = detailState();

    return state.status === 'success' ? state.data : null;
  });

  const loadScheduleDetail = (scheduleId: string) => {
    setDetailState(routeLoading<ScheduleDetail>());

    void fetchScheduleDetail(scheduleId)
      .then((result) => {
        setDetailState(routeSuccess(result));
      })
      .catch(() => {
        setDetailState(
          routeError<ScheduleDetail>(
            '상세 일정 정보를 다시 불러와야 할 것 같아요.',
          ),
        );
        showFlash('error', '상세 스케줄을 불러오지 못했어요.');
      });
  };

  createEffect(() => {
    loadScheduleDetail(params.scheduleId);
  });

  const copyAddress = async () => {
    const currentDetail = detail();

    if (!currentDetail) {
      return;
    }

    try {
      await copyText(currentDetail.address);
      showFlash('success', '주소를 복사했어요.');
    } catch {
      showFlash('error', '주소 복사에 실패했어요.');
    }
  };

  return (
    <Switch>
      <Match when={detailState().status === 'loading'}>
        <RouteStatusPage isLoading />
      </Match>
      <Match when={detailState().status === 'error'}>
        <RouteStatusPage
          title="상세 스케줄을 불러오지 못했어요"
          message={getRouteErrorMessage(
            detailState(),
            '잠시 후 다시 시도해주세요.',
          )}
          actionLabel="다시 불러오기"
          onAction={() => loadScheduleDetail(params.scheduleId)}
        />
      </Match>
      <Match when={detail()}>
        {(currentDetail) => (
          <ScheduleDetailPage
            detail={currentDetail()}
            onBack={goBack}
            onCopyAddress={copyAddress}
            onOpenAttendance={() =>
              navigate(routes.attendanceOverview(currentDetail().id))
            }
          />
        )}
      </Match>
    </Switch>
  );
}
