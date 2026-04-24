import { useNavigate, useParams } from '@solidjs/router';
import { createMemo } from 'solid-js';
import type { AttendancePlatformId } from '../../app/types';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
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

export function AttendanceOverviewRoute() {
  const params = useParams<{ scheduleId: string }>();
  const navigate = useNavigate();
  const goBack = useBackNavigation(routes.scheduleDetail(params.scheduleId));

  const snapshot = createMemo(
    () =>
      attendanceOverviewByScheduleId[params.scheduleId] ??
      attendanceOverviewByScheduleId[defaultScheduleId],
  );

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

  const overview = createMemo(
    () =>
      attendanceOverviewByScheduleId[params.scheduleId] ??
      attendanceOverviewByScheduleId[defaultScheduleId],
  );
  const platformId = createMemo<AttendancePlatformId>(() =>
    isAttendancePlatformId(params.platformId) ? params.platformId : 'android',
  );
  const detail = createMemo(() => {
    const platformDetails = attendancePlatformDetails[platformId()];

    return (
      platformDetails[overview().status] ??
      platformDetails.live ??
      platformDetails.before ??
      attendancePlatformDetails.android.complete!
    );
  });

  return <AttendancePlatformPage detail={detail()} onBack={goBack} />;
}
