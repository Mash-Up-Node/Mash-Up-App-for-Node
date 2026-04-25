import { useNavigate, useParams } from '@solidjs/router';
import {
  Match,
  Switch,
  createEffect,
  createMemo,
  createSignal,
} from 'solid-js';
import type {
  AttendanceOverviewSnapshot,
  AttendancePlatformDetail,
  AttendancePlatformId,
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
  fetchAttendanceOverview,
  fetchAttendancePlatformDetail,
} from '../../features/seminar/model/service';
import { RouteStatusPage } from '../../shared/ui/route-status/RouteStatusPage';
import { AttendanceOverviewPage } from './AttendanceOverviewPage';
import { AttendancePlatformPage } from './AttendancePlatformPage';

const attendancePlatformIds = [
  'product-design',
  'android',
  'ios',
  'web',
  'spring',
  'node',
] as const satisfies readonly AttendancePlatformId[];

function isAttendancePlatformId(
  value: string | undefined,
): value is AttendancePlatformId {
  return attendancePlatformIds.some((id) => id === value);
}

export function AttendanceOverviewRoute() {
  const params = useParams<{ scheduleId: string }>();
  const navigate = useNavigate();
  const goBack = useBackNavigation(routes.scheduleDetail(params.scheduleId));
  const { showFlash } = useAppServices();
  const [overviewState, setOverviewState] =
    createSignal<RouteLoadState<AttendanceOverviewSnapshot>>(
      routeLoading<AttendanceOverviewSnapshot>(),
    );
  const snapshot = createMemo(() => {
    const state = overviewState();

    return state.status === 'success' ? state.data : null;
  });

  const loadOverview = (scheduleId: string) => {
    setOverviewState(routeLoading<AttendanceOverviewSnapshot>());

    void fetchAttendanceOverview(scheduleId)
      .then((result) => {
        setOverviewState(routeSuccess(result));
      })
      .catch(() => {
        setOverviewState(
          routeError<AttendanceOverviewSnapshot>(
            '플랫폼별 출석 데이터를 다시 불러와야 할 것 같아요.',
          ),
        );
        showFlash('error', '출석현황을 불러오지 못했어요.');
      });
  };

  createEffect(() => {
    loadOverview(params.scheduleId);
  });

  return (
    <Switch>
      <Match when={overviewState().status === 'loading'}>
        <RouteStatusPage isLoading />
      </Match>
      <Match when={overviewState().status === 'error'}>
        <RouteStatusPage
          title="출석현황을 불러오지 못했어요"
          message={getRouteErrorMessage(
            overviewState(),
            '잠시 후 다시 시도해주세요.',
          )}
          actionLabel="다시 불러오기"
          onAction={() => loadOverview(params.scheduleId)}
        />
      </Match>
      <Match when={snapshot()}>
        {(currentSnapshot) => (
          <AttendanceOverviewPage
            snapshot={currentSnapshot()}
            onBack={goBack}
            onOpenPlatform={(platformId) =>
              navigate(
                routes.attendancePlatform(
                  currentSnapshot().scheduleId,
                  platformId,
                ),
              )
            }
          />
        )}
      </Match>
    </Switch>
  );
}

export function AttendancePlatformRoute() {
  const params = useParams<{
    scheduleId: string;
    platformId: string;
  }>();
  const goBack = useBackNavigation(
    routes.attendanceOverview(params.scheduleId),
  );
  const { showFlash } = useAppServices();

  const platformId = createMemo<AttendancePlatformId | null>(() =>
    isAttendancePlatformId(params.platformId) ? params.platformId : null,
  );
  const [detailState, setDetailState] =
    createSignal<RouteLoadState<AttendancePlatformDetail>>(
      routeLoading<AttendancePlatformDetail>(),
    );
  const detail = createMemo(() => {
    const state = detailState();

    return state.status === 'success' ? state.data : null;
  });

  const loadPlatformDetail = (
    scheduleId: string,
    selectedPlatformId: AttendancePlatformId | null,
  ) => {
    if (!selectedPlatformId) {
      setDetailState(
        routeError<AttendancePlatformDetail>(
          '존재하지 않는 플랫폼 출석현황이에요.',
        ),
      );
      return;
    }

    setDetailState(routeLoading<AttendancePlatformDetail>());

    void fetchAttendancePlatformDetail(scheduleId, selectedPlatformId)
      .then((result) => {
        setDetailState(routeSuccess(result));
      })
      .catch(() => {
        setDetailState(
          routeError<AttendancePlatformDetail>(
            '플랫폼 멤버 출석 데이터를 다시 불러와야 할 것 같아요.',
          ),
        );
        showFlash('error', '플랫폼 출석현황을 불러오지 못했어요.');
      });
  };

  createEffect(() => {
    loadPlatformDetail(params.scheduleId, platformId());
  });

  return (
    <Switch>
      <Match when={detailState().status === 'loading'}>
        <RouteStatusPage isLoading />
      </Match>
      <Match when={detailState().status === 'error'}>
        <RouteStatusPage
          title="플랫폼 출석현황을 불러오지 못했어요"
          message={getRouteErrorMessage(
            detailState(),
            '잠시 후 다시 시도해주세요.',
          )}
          actionLabel="다시 불러오기"
          onAction={() => loadPlatformDetail(params.scheduleId, platformId())}
        />
      </Match>
      <Match when={detail()}>
        {(currentDetail) => (
          <AttendancePlatformPage detail={currentDetail()} onBack={goBack} />
        )}
      </Match>
    </Switch>
  );
}
