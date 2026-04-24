import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import {
  type Accessor,
  Match,
  Show,
  Switch,
  createMemo,
  createSignal,
  onCleanup,
  onMount,
} from 'solid-js';
import { CameraPreviewSheet } from '../features/camera/CameraPreviewSheet';
import { MascotFeature } from '../features/mascot/MascotFeature';
import { BottomNav } from '../features/navigation/BottomNav';
import { AttendanceOverviewPage } from '../pages/attendance/AttendanceOverviewPage';
import { AttendancePlatformPage } from '../pages/attendance/AttendancePlatformPage';
import { BirthdayPage } from '../pages/birthday/BirthdayPage';
import { CarrotPage } from '../pages/carrot/CarrotPage';
import { LoginPage } from '../pages/login/LoginPage';
import { MorePage } from '../pages/more/MorePage';
import { ActivityCardEditPage } from '../pages/mypage/ActivityCardEditPage';
import { ActivityCardPreviewPage } from '../pages/mypage/ActivityCardPreviewPage';
import { MyPage } from '../pages/mypage/MyPage';
import { ScheduleDetailPage } from '../pages/seminar/ScheduleDetailPage';
import { SeminarPage } from '../pages/seminar/SeminarPage';
import {
  activityHistory,
  attendanceOverviewByScheduleId,
  attendancePlatformDetails,
  upcomingBirthdays,
  carrotRankingSnapshot,
  defaultScheduleId,
  defaultProfile,
  myPageSnapshot,
  moreMenuItems,
  scheduleDetails,
} from '../shared/mocks/demo-data';
import {
  openNativeCamera,
  restoreCameraCapture,
} from '../shared/native/camera';
import { scheduleMascotFeedingReminder } from '../shared/native/notifications';
import { cx } from '../shared/utils/cx';
import type {
  AttendancePlatformId,
  CameraCapture,
  CarrotTab,
  FlashTone,
  MoreMenuKey,
  RootScreen,
  ScheduleDetail,
  ScheduleTab,
  Screen,
  ActivityCardDraft,
  ActivityCardSnapshot,
} from './types';
import * as styles from './App.css';

const CAMERA_HISTORY_KEY = '__mashupCameraPreview';
const CARD_EDIT_OPTIONS: Record<
  keyof ActivityCardDraft,
  Array<string | null>
> = {
  generationLabel: ['12기', '13기'],
  platformLabel: ['Product Designer', 'Web'],
  projectTeamLabel: [null, 'Branding Team'],
  roleLabel: [null, 'Branding Team 부팀장'],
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

export function App() {
  const [screen, setScreen] = createSignal<Screen>('login');
  const [scheduleTab, setScheduleTab] = createSignal<ScheduleTab>('week');
  const [selectedScheduleId, setSelectedScheduleId] =
    createSignal(defaultScheduleId);
  const [selectedAttendancePlatformId, setSelectedAttendancePlatformId] =
    createSignal<AttendancePlatformId>('android');
  const [carrotTab, setCarrotTab] = createSignal<CarrotTab>('crew');
  const [mascotAttendanceEntryKey, setMascotAttendanceEntryKey] =
    createSignal(0);
  const [moreEntryScreen, setMoreEntryScreen] =
    createSignal<RootScreen>('seminar');
  const [carrotEntryScreen, setCarrotEntryScreen] = createSignal<
    'more' | 'mascot-mission'
  >('more');
  const [flash, setFlash] = createSignal<{
    tone: FlashTone;
    text: string;
  } | null>(null);
  const [cameraCapture, setCameraCapture] = createSignal<CameraCapture | null>(
    null,
  );
  const [nickname, setNickname] = createSignal(defaultProfile.nickname);
  const [platform, setPlatform] = createSignal(defaultProfile.platform);
  const [studyKey, setStudyKey] = createSignal(defaultProfile.studyKey);
  const [activityCardIndex, setActivityCardIndex] = createSignal(0);
  const [activityCardDraft, setActivityCardDraft] =
    createSignal<ActivityCardDraft>(myPageSnapshot.editableCard);
  let flashTimer: number | undefined;

  const currentScreen = createMemo<RootScreen>(() =>
    screen() === 'mypage' ? 'mypage' : 'seminar',
  );
  const showBottomNav = createMemo(
    () => screen() === 'seminar' || screen() === 'mypage',
  );
  const displayName = createMemo(
    () => nickname().trim() || defaultProfile.nickname,
  );
  const selectedScheduleDetail = createMemo<ScheduleDetail>(
    () =>
      scheduleDetails[selectedScheduleId()] ??
      scheduleDetails[defaultScheduleId],
  );
  const selectedAttendanceOverview = createMemo(
    () =>
      attendanceOverviewByScheduleId[selectedScheduleId()] ??
      attendanceOverviewByScheduleId[defaultScheduleId],
  );
  const selectedAttendancePlatformDetail = createMemo(() => {
    const platformDetails =
      attendancePlatformDetails[selectedAttendancePlatformId()];

    return (
      platformDetails[selectedAttendanceOverview().status] ??
      platformDetails.live ??
      platformDetails.before ??
      attendancePlatformDetails.android.complete!
    );
  });
  const activityCards = createMemo<ActivityCardSnapshot[]>(() => {
    const draft = activityCardDraft();

    return myPageSnapshot.activityCards.map((card, index) => {
      const chips = card.chips.map((chip) => {
        if (chip === 'Platform' || chip === 'Product Design') {
          return draft.platformLabel;
        }
        if (chip === 'Project Team') {
          return draft.projectTeamLabel ?? 'Project Team';
        }
        if (chip === 'Role') {
          return draft.roleLabel ?? 'Role';
        }

        return chip;
      });

      if (index === 0) {
        return {
          ...card,
          generationLabel: draft.generationLabel,
          chips: [
            draft.platformLabel,
            draft.projectTeamLabel,
            draft.roleLabel,
          ].filter((value): value is string => Boolean(value)),
        };
      }

      return {
        ...card,
        generationLabel: draft.generationLabel,
        chips,
      };
    });
  });
  const activeActivityCard = createMemo<ActivityCardSnapshot>(
    () => activityCards()[activityCardIndex()] ?? activityCards()[0],
  );
  const canSaveActivityCard = createMemo(() =>
    Boolean(
      activityCardDraft().projectTeamLabel && activityCardDraft().roleLabel,
    ),
  );

  const navigate = (nextScreen: RootScreen) => {
    setScreen(nextScreen);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  const showFlash = (tone: FlashTone, text: string) => {
    if (flashTimer) {
      window.clearTimeout(flashTimer);
    }

    setFlash({ tone, text });
    flashTimer = window.setTimeout(() => setFlash(null), 3_200);
  };

  const hasCameraHistoryState = () =>
    Boolean(window.history.state?.[CAMERA_HISTORY_KEY]);

  const presentCameraCapture = (capture: CameraCapture, pushHistory = true) => {
    setCameraCapture(capture);

    if (pushHistory && !hasCameraHistoryState()) {
      window.history.pushState(
        {
          ...(window.history.state ?? {}),
          [CAMERA_HISTORY_KEY]: true,
        },
        '',
      );
    }
  };

  const closeCameraPreview = (preferHistory = true) => {
    if (preferHistory && hasCameraHistoryState()) {
      window.history.back();
      return;
    }

    setCameraCapture(null);
  };

  const openCamera = async () => {
    showFlash('info', '카메라를 여는 중이에요.');

    const result = await openNativeCamera();

    if (result.status === 'captured') {
      presentCameraCapture(result.capture);
      showFlash('success', '촬영한 사진을 불러왔어요.');
      return;
    }

    if (result.status === 'error') {
      showFlash('error', result.message);
    }
  };

  const scheduleMascotReminder = async () => {
    showFlash('info', '알림 권한과 기기 설정을 확인하는 중이에요.');

    const result = await scheduleMascotFeedingReminder();

    showFlash(result.ok ? 'success' : 'error', result.message);
  };

  const startDemo = () => {
    setScreen('seminar');
    setScheduleTab('week');
  };

  const openMore = (entryScreen: RootScreen) => {
    setMoreEntryScreen(entryScreen);
    setScreen('more');
  };

  const openScheduleDetail = (scheduleId: string) => {
    if (!(scheduleId in scheduleDetails)) {
      showFlash('error', '선택한 일정을 찾지 못했어요.');
      return;
    }

    setSelectedScheduleId(scheduleId);
    setScreen('schedule-detail');
    scrollToTop();
  };

  const openActivityCardPreview = () => {
    setScreen('mypage-card');
  };

  const openActivityCardEdit = () => {
    setScreen('mypage-card-edit');
  };

  const cycleActivityCardField = (field: keyof ActivityCardDraft) => {
    const options = CARD_EDIT_OPTIONS[field];
    const current = activityCardDraft()[field];
    const nextIndex =
      (options.findIndex((option) => option === current) + 1) % options.length;

    setActivityCardDraft((draft) => ({
      ...draft,
      [field]: options[nextIndex],
    }));
  };

  const saveActivityCard = () => {
    if (!canSaveActivityCard()) {
      return;
    }

    setScreen('mypage-card');
    showFlash('success', '저장 완료!');
  };

  const downloadActivityCard = () => {
    showFlash('info', '다운로드 기능은 다음 단계에서 이어서 연결할게요.');
  };

  const editIntro = () => {
    showFlash('info', '소개 편집은 다음 단계에서 이어서 연결할게요.');
  };

  const backFromSubPage = () => {
    switch (screen()) {
      case 'schedule-detail':
        setScreen('seminar');
        return;
      case 'attendance-overview':
        setScreen('schedule-detail');
        return;
      case 'attendance-platform':
        setScreen('attendance-overview');
        return;
      case 'mypage-card':
        setScreen('mypage');
        return;
      case 'mypage-card-edit':
        setScreen('mypage-card');
        return;
      case 'carrot':
        setScreen(carrotEntryScreen());
        return;
      case 'birthday':
      case 'mascot':
        setScreen('more');
        return;
      case 'mascot-mission':
        setScreen('mascot');
        return;
      case 'more':
        setScreen(moreEntryScreen());
        return;
      default:
        setScreen('seminar');
    }
  };

  const onMoreSelect = (key: MoreMenuKey) => {
    switch (key) {
      case 'carrot':
        setCarrotEntryScreen('more');
        setScreen('carrot');
        return;
      case 'birthday':
        setScreen('birthday');
        return;
      case 'mascot':
        setMascotAttendanceEntryKey((key) => key + 1);
        setScreen('mascot');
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
  };

  const copyAddress = async () => {
    try {
      await copyText(selectedScheduleDetail().address);
      showFlash('success', '주소를 복사했어요.');
    } catch {
      showFlash('error', '주소 복사에 실패했어요.');
    }
  };

  const openAttendance = () => {
    setSelectedAttendancePlatformId('android');
    setScreen('attendance-overview');
    scrollToTop();
  };

  const openAttendancePlatform = (platformId: AttendancePlatformId) => {
    setSelectedAttendancePlatformId(platformId);
    setScreen('attendance-platform');
    scrollToTop();
  };

  const openMascotMission = () => {
    setScreen('mascot-mission');
    scrollToTop();
  };

  const openCarrotFromMission = () => {
    setCarrotEntryScreen('mascot-mission');
    setScreen('carrot');
  };

  const openMissionPolicy = () => {
    showFlash('info', '미션 정책 링크는 다음 단계에서 실제 문서와 연결할게요.');
  };

  const sendBirthdayMessage = (name: string, message: string) => {
    showFlash(
      'success',
      `${name}님에게 메시지를 남겼어요. ${message.length}자 전달 완료!`,
    );
  };

  onMount(() => {
    const handlePopState = () => {
      if (!hasCameraHistoryState()) {
        setCameraCapture(null);
      }
    };

    window.addEventListener('popstate', handlePopState);

    let restoredListener: { remove: () => Promise<void> } | undefined;
    let notificationListener: { remove: () => Promise<void> } | undefined;
    let backButtonListener: { remove: () => Promise<void> } | undefined;

    if (Capacitor.isNativePlatform()) {
      void CapacitorApp.addListener('backButton', (event) => {
        if (cameraCapture()) {
          closeCameraPreview(false);
          return;
        }

        if (screen() === 'seminar' || screen() === 'login') {
          if (event.canGoBack) {
            window.history.back();
            return;
          }

          void CapacitorApp.exitApp();
          return;
        }

        backFromSubPage();
      }).then((listener) => {
        backButtonListener = listener;
      });

      void CapacitorApp.addListener('appRestoredResult', (event) => {
        if (
          event.pluginId !== 'Camera' ||
          event.methodName !== 'getPhoto' ||
          !event.success ||
          !event.data
        ) {
          return;
        }

        const restored = restoreCameraCapture(event.data);

        if (!restored) {
          showFlash('error', '복구된 카메라 결과를 읽지 못했어요.');
          return;
        }

        presentCameraCapture(restored);
        showFlash('info', '촬영 결과를 복구했어요.');
      }).then((listener) => {
        restoredListener = listener;
      });

      void LocalNotifications.addListener('localNotificationReceived', () => {
        showFlash('success', '매숑이 알림이 도착했어요.');
      }).then((listener) => {
        notificationListener = listener;
      });
    }

    onCleanup(() => {
      window.removeEventListener('popstate', handlePopState);
      void backButtonListener?.remove();
      void restoredListener?.remove();
      void notificationListener?.remove();

      if (flashTimer) {
        window.clearTimeout(flashTimer);
      }
    });
  });

  return (
    <div class={styles.appRoot}>
      <div
        class={cx(
          styles.phoneShell,
          screen() === 'login' && styles.phoneShellLogin,
        )}
      >
        <Show when={flash()}>
          {(currentFlash: Accessor<{ tone: FlashTone; text: string }>) => (
            <div
              class={cx(
                styles.flashToast,
                styles.flashTone[currentFlash().tone],
              )}
              role="status"
              aria-live="polite"
            >
              {currentFlash().text}
            </div>
          )}
        </Show>

        <Show
          when={screen() === 'login'}
          fallback={
            <>
              <Switch>
                <Match when={screen() === 'seminar'}>
                  <SeminarPage
                    tab={scheduleTab()}
                    onTabChange={setScheduleTab}
                    onOpenMore={() => openMore('seminar')}
                    onFeedMascot={scheduleMascotReminder}
                    onOpenScheduleDetail={openScheduleDetail}
                  />
                </Match>
                <Match when={screen() === 'mypage'}>
                  <MyPage
                    snapshot={myPageSnapshot}
                    nickname={displayName()}
                    cards={activityCards()}
                    activeCardIndex={activityCardIndex()}
                    history={activityHistory}
                    onOpenSettings={() => openMore('mypage')}
                    onOpenActivityCard={openActivityCardPreview}
                    onSelectActivityCard={setActivityCardIndex}
                    onEditIntro={editIntro}
                  />
                </Match>
                <Match when={screen() === 'mypage-card'}>
                  <ActivityCardPreviewPage
                    card={activeActivityCard()}
                    nickname={displayName()}
                    onBack={backFromSubPage}
                    onDownload={downloadActivityCard}
                    onEdit={openActivityCardEdit}
                  />
                </Match>
                <Match when={screen() === 'mypage-card-edit'}>
                  <ActivityCardEditPage
                    draft={activityCardDraft()}
                    canSave={canSaveActivityCard()}
                    onBack={backFromSubPage}
                    onCycleField={cycleActivityCardField}
                    onSave={saveActivityCard}
                  />
                </Match>
                <Match when={screen() === 'schedule-detail'}>
                  <ScheduleDetailPage
                    detail={selectedScheduleDetail()}
                    onBack={backFromSubPage}
                    onCopyAddress={copyAddress}
                    onOpenAttendance={openAttendance}
                  />
                </Match>
                <Match when={screen() === 'attendance-overview'}>
                  <AttendanceOverviewPage
                    snapshot={selectedAttendanceOverview()}
                    onBack={backFromSubPage}
                    onOpenPlatform={openAttendancePlatform}
                  />
                </Match>
                <Match when={screen() === 'attendance-platform'}>
                  <AttendancePlatformPage
                    detail={selectedAttendancePlatformDetail()}
                    onBack={backFromSubPage}
                  />
                </Match>
                <Match when={screen() === 'more'}>
                  <MorePage
                    items={moreMenuItems}
                    onBack={backFromSubPage}
                    onSelect={onMoreSelect}
                  />
                </Match>
                <Match when={screen() === 'carrot'}>
                  <CarrotPage
                    snapshot={carrotRankingSnapshot}
                    tab={carrotTab()}
                    onBack={backFromSubPage}
                    onTabChange={setCarrotTab}
                  />
                </Match>
                <Match when={screen() === 'birthday'}>
                  <BirthdayPage
                    birthdays={upcomingBirthdays}
                    onBack={backFromSubPage}
                    onSendMessage={(person, message) =>
                      sendBirthdayMessage(person.name, message)
                    }
                  />
                </Match>
                <Match
                  when={screen() === 'mascot' || screen() === 'mascot-mission'}
                >
                  <MascotFeature
                    page={screen() === 'mascot' ? 'home' : 'mission'}
                    attendanceEntryKey={mascotAttendanceEntryKey()}
                    onBack={backFromSubPage}
                    onOpenMission={openMascotMission}
                    onOpenCarrot={openCarrotFromMission}
                    onOpenPolicy={openMissionPolicy}
                    showFlash={showFlash}
                    scrollToTop={scrollToTop}
                  />
                </Match>
              </Switch>

              <Show when={showBottomNav()}>
                <BottomNav
                  screen={currentScreen()}
                  onNavigate={navigate}
                  onCenterAction={openCamera}
                />
              </Show>

              <CameraPreviewSheet
                capture={cameraCapture()}
                onClose={() => closeCameraPreview(true)}
                onRetake={openCamera}
              />
            </>
          }
        >
          <LoginPage
            nickname={nickname()}
            platform={platform()}
            studyKey={studyKey()}
            onNicknameInput={setNickname}
            onPlatformInput={setPlatform}
            onStudyKeyInput={setStudyKey}
            onStart={startDemo}
          />
        </Show>
      </div>
    </div>
  );
}
