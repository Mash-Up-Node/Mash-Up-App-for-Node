import { useNavigate, useParams } from '@solidjs/router';
import { createEffect, createMemo, createSignal } from 'solid-js';
import type {
  AttendanceOverviewSnapshot,
  AttendancePlatformDetail,
  AttendancePlatformId,
} from '../../app/types';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import {
  fetchAttendanceOverview,
  fetchAttendancePlatformDetail,
} from '../../features/seminar/model/service';
import {
  attendanceOverviewByScheduleId,
  attendancePlatformDetails,
  defaultScheduleId,
} from '../../shared/mocks/demo-data';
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

function getFallbackOverview(scheduleId: string): AttendanceOverviewSnapshot {
  return (
    attendanceOverviewByScheduleId[scheduleId] ??
    attendanceOverviewByScheduleId[defaultScheduleId]
  );
}

function getFallbackPlatformDetail(
  scheduleId: string,
  platformId: AttendancePlatformId,
): AttendancePlatformDetail {
  const overview = getFallbackOverview(scheduleId);
  const platformDetails = attendancePlatformDetails[platformId];

  return (
    platformDetails[overview.status] ??
    platformDetails.live ??
    platformDetails.before ??
    attendancePlatformDetails.android.complete!
  );
}

export function AttendanceOverviewRoute() {
  const params = useParams<{ scheduleId: string }>();
  const navigate = useNavigate();
  const goBack = useBackNavigation(routes.scheduleDetail(params.scheduleId));
  const { showFlash } = useAppServices();
  const [snapshot, setSnapshot] = createSignal<AttendanceOverviewSnapshot>(
    getFallbackOverview(params.scheduleId),
  );

  createEffect(() => {
    const scheduleId = params.scheduleId;

    setSnapshot(getFallbackOverview(scheduleId));

    void fetchAttendanceOverview(scheduleId)
      .then(setSnapshot)
      .catch(() => {
        showFlash('error', '출석현황을 불러오지 못했어요.');
      });
  });

  return (
    <AttendanceOverviewPage
      snapshot={snapshot()}
      onBack={goBack}
      onOpenPlatform={(platformId) =>
        navigate(routes.attendancePlatform(snapshot().scheduleId, platformId))
      }
    />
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

  const platformId = createMemo<AttendancePlatformId>(() =>
    isAttendancePlatformId(params.platformId) ? params.platformId : 'android',
  );
  const [detail, setDetail] = createSignal<AttendancePlatformDetail>(
    getFallbackPlatformDetail(params.scheduleId, platformId()),
  );

  createEffect(() => {
    const scheduleId = params.scheduleId;
    const selectedPlatformId = platformId();

    setDetail(getFallbackPlatformDetail(scheduleId, selectedPlatformId));

    void fetchAttendancePlatformDetail(scheduleId, selectedPlatformId)
      .then(setDetail)
      .catch(() => {
        showFlash('error', '플랫폼 출석현황을 불러오지 못했어요.');
      });
  });

  return <AttendancePlatformPage detail={detail()} onBack={goBack} />;
}
