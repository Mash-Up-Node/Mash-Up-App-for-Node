import {
  Navigate,
  Route,
  useNavigate,
  useParams,
  useSearchParams,
} from '@solidjs/router';
import { createMemo, createSignal } from 'solid-js';
import { AttendanceOverviewPage } from '../pages/attendance/AttendanceOverviewPage';
import { AttendancePlatformPage } from '../pages/attendance/AttendancePlatformPage';
import { BirthdayPage } from '../pages/birthday/BirthdayPage';
import { CarrotPage } from '../pages/carrot/CarrotPage';
import { LoginPage } from '../pages/login/LoginPage';
import {
  ActivityCardEditRoute,
  ActivityCardPreviewRoute,
  MyPageHomeRoute,
  MyPageRoutes,
} from '../pages/mypage/MyPageRoutes';
import {
  MascotHomeRoute,
  MascotMissionRoute,
  MascotRoutes,
} from '../pages/mascot/MascotRoutes';
import { MorePage } from '../pages/more/MorePage';
import { ScheduleDetailPage } from '../pages/seminar/ScheduleDetailPage';
import { SeminarPage } from '../pages/seminar/SeminarPage';
import {
  attendanceOverviewByScheduleId,
  attendancePlatformDetails,
  carrotRankingSnapshot,
  defaultScheduleId,
  moreMenuItems,
  scheduleDetails,
  upcomingBirthdays,
} from '../shared/mocks/demo-data';
import { scheduleMascotFeedingReminder } from '../shared/native/notifications';
import type {
  AttendancePlatformId,
  CarrotTab,
  ScheduleDetail,
  ScheduleTab,
} from './types';
import { routes } from './navigation/routes';
import { useBackNavigation } from './navigation/useBackNavigation';
import { useAppServices } from './providers/AppServicesProvider';
import { useProfile } from './providers/ProfileProvider';

type SeminarSearchParams = {
  tab?: ScheduleTab;
};

const attendancePlatformIds = [
  'product-design',
  'android',
  'ios',
  'web',
  'spring',
  'node',
] as const satisfies readonly AttendancePlatformId[];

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

function isAttendancePlatformId(
  value: string | undefined,
): value is AttendancePlatformId {
  return attendancePlatformIds.some((id) => id === value);
}

function LoginRoute() {
  const navigate = useNavigate();
  const profile = useProfile();

  return (
    <LoginPage
      nickname={profile.nickname()}
      platform={profile.platform()}
      studyKey={profile.studyKey()}
      onNicknameInput={profile.setNickname}
      onPlatformInput={profile.setPlatform}
      onStudyKeyInput={profile.setStudyKey}
      onStart={() => navigate(routes.seminar, { replace: true })}
    />
  );
}

function SeminarRoute() {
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

function ScheduleDetailRoute() {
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

function AttendanceOverviewRoute() {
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

function AttendancePlatformRoute() {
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

function MoreRoute() {
  const navigate = useNavigate();
  const goBack = useBackNavigation(routes.seminar);
  const { showFlash } = useAppServices();

  return (
    <MorePage
      items={moreMenuItems}
      onBack={goBack}
      onSelect={(key) => {
        switch (key) {
          case 'carrot':
            navigate(routes.carrot);
            return;
          case 'birthday':
            navigate(routes.birthday);
            return;
          case 'mascot':
            navigate(routes.mascot, {
              state: { openAttendance: true },
            });
            return;
          case 'notifications':
            showFlash(
              'info',
              '알림 설정은 네이티브 설정 화면과 이어서 붙일 수 있어요.',
            );
            return;
          case 'settings':
            showFlash('info', '설정 화면은 다음 단계에서 확장할게요.');
        }
      }}
    />
  );
}

function CarrotRoute() {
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

function BirthdayRoute() {
  const goBack = useBackNavigation(routes.more);
  const { showFlash } = useAppServices();

  return (
    <BirthdayPage
      birthdays={upcomingBirthdays}
      onBack={goBack}
      onSendMessage={(person, message) =>
        showFlash(
          'success',
          `${person.name}님에게 메시지를 남겼어요. ${message.length}자 전달 완료!`,
        )
      }
    />
  );
}

export function AppRoutes() {
  return (
    <>
      <Route path={routes.login} component={LoginRoute} />
      <Route path={routes.seminar} component={SeminarRoute} />
      <Route path="/seminar/:scheduleId" component={ScheduleDetailRoute} />
      <Route
        path="/seminar/:scheduleId/attendance"
        component={AttendanceOverviewRoute}
      />
      <Route
        path="/seminar/:scheduleId/attendance/:platformId"
        component={AttendancePlatformRoute}
      />
      <Route path={routes.more} component={MoreRoute} />
      <Route path={routes.carrot} component={CarrotRoute} />
      <Route path={routes.birthday} component={BirthdayRoute} />
      <Route path={routes.mypage} component={MyPageRoutes}>
        <Route path="/" component={MyPageHomeRoute} />
        <Route path="/card" component={ActivityCardPreviewRoute} />
        <Route path="/card/edit" component={ActivityCardEditRoute} />
      </Route>
      <Route path={routes.mascot} component={MascotRoutes}>
        <Route path="/" component={MascotHomeRoute} />
        <Route path="/mission" component={MascotMissionRoute} />
      </Route>
      <Route path="*all" component={() => <Navigate href={routes.login} />} />
    </>
  );
}
