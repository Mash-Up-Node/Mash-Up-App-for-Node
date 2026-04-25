import { useNavigate, useParams, useSearchParams } from '@solidjs/router';
import { createEffect, createMemo, createSignal, onMount } from 'solid-js';
import type {
  ScheduleDetail,
  ScheduleGroup,
  ScheduleTab,
  WeeklyScheduleCard,
} from '../../app/types';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import {
  fetchScheduleDetail,
  fetchSeminarHome,
} from '../../features/seminar/model/service';
import {
  defaultScheduleId,
  scheduleGroups,
  scheduleDetails,
  weeklySchedule,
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
  const [daysUntilNextSeminar, setDaysUntilNextSeminar] = createSignal(11);
  const [weeklyScheduleSnapshot, setWeeklyScheduleSnapshot] =
    createSignal<WeeklyScheduleCard | null>(weeklySchedule);
  const [scheduleGroupSnapshots, setScheduleGroupSnapshots] =
    createSignal<ScheduleGroup[]>(scheduleGroups);

  const tab = createMemo<ScheduleTab>(() =>
    searchParams.tab === 'all' ? 'all' : 'week',
  );

  const scheduleReminder = async () => {
    showFlash('info', '알림 권한과 기기 설정을 확인하는 중이에요.');

    const result = await scheduleMascotFeedingReminder();

    showFlash(result.ok ? 'success' : 'error', result.message);
  };

  const openScheduleDetail = (scheduleId: string) => {
    navigate(routes.scheduleDetail(scheduleId));
  };

  onMount(() => {
    void fetchSeminarHome()
      .then((result) => {
        setDaysUntilNextSeminar(result.daysUntilNextSeminar);
        setWeeklyScheduleSnapshot(result.weeklySchedule);
        setScheduleGroupSnapshots(result.scheduleGroups);
      })
      .catch(() => {
        showFlash('error', '세미나 일정을 불러오지 못했어요.');
      });
  });

  return (
    <SeminarPage
      tab={tab()}
      daysUntilNextSeminar={daysUntilNextSeminar()}
      weeklySchedule={weeklyScheduleSnapshot()}
      scheduleGroups={scheduleGroupSnapshots()}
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

  const getFallbackDetail = () =>
    scheduleDetails[params.scheduleId] ?? scheduleDetails[defaultScheduleId];
  const [detail, setDetail] = createSignal<ScheduleDetail>(getFallbackDetail());

  createEffect(() => {
    const scheduleId = params.scheduleId;

    setDetail(getFallbackDetail());

    void fetchScheduleDetail(scheduleId)
      .then(setDetail)
      .catch(() => {
        showFlash('error', '상세 스케줄을 불러오지 못했어요.');
      });
  });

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
