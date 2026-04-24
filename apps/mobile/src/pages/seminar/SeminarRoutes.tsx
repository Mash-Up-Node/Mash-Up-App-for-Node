import { useNavigate, useParams, useSearchParams } from '@solidjs/router';
import { createMemo } from 'solid-js';
import type { ScheduleDetail, ScheduleTab } from '../../app/types';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import {
  defaultScheduleId,
  scheduleDetails,
} from '../../shared/mocks/demo-data';
import { scheduleMascotFeedingReminder } from '../../shared/native/notifications';
import { ScheduleDetailPage } from './ScheduleDetailPage';
import { SeminarPage } from './SeminarPage';

type SeminarSearchParams = {
  tab?: ScheduleTab;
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

  const tab = createMemo<ScheduleTab>(() =>
    searchParams.tab === 'all' ? 'all' : 'week',
  );

  const scheduleReminder = async () => {
    showFlash('info', '알림 권한과 기기 설정을 확인하는 중이에요.');

    const result = await scheduleMascotFeedingReminder();

    showFlash(result.ok ? 'success' : 'error', result.message);
  };

  const openScheduleDetail = (scheduleId: string) => {
    if (!(scheduleId in scheduleDetails)) {
      showFlash('error', '선택한 일정을 찾지 못했어요.');
      return;
    }

    navigate(routes.scheduleDetail(scheduleId));
  };

  return (
    <SeminarPage
      tab={tab()}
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
  );
}

export function ScheduleDetailRoute() {
  const params = useParams<{ scheduleId: string }>();
  const navigate = useNavigate();
  const goBack = useBackNavigation(routes.seminar);
  const { showFlash } = useAppServices();

  const detail = createMemo<ScheduleDetail>(
    () =>
      scheduleDetails[params.scheduleId] ?? scheduleDetails[defaultScheduleId],
  );

  const copyAddress = async () => {
    try {
      await copyText(detail().address);
      showFlash('success', '주소를 복사했어요.');
    } catch {
      showFlash('error', '주소 복사에 실패했어요.');
    }
  };

  return (
    <ScheduleDetailPage
      detail={detail()}
      onBack={goBack}
      onCopyAddress={copyAddress}
      onOpenAttendance={() => navigate(routes.attendanceOverview(detail().id))}
    />
  );
}
