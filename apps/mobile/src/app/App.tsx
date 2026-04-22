import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import {
  Match,
  Show,
  Switch,
  createMemo,
  createSignal,
  onCleanup,
  onMount,
} from 'solid-js';
import { CameraPreviewSheet } from '../features/camera/CameraPreviewSheet';
import { BottomNav } from '../features/navigation/BottomNav';
import { BirthdayPage } from '../pages/birthday/BirthdayPage';
import { CarrotPage } from '../pages/carrot/CarrotPage';
import { LoginPage } from '../pages/login/LoginPage';
import { MascotMissionPage } from '../pages/mascot/MascotMissionPage';
import { MascotPage } from '../pages/mascot/MascotPage';
import { MorePage } from '../pages/more/MorePage';
import { MyPage } from '../pages/mypage/MyPage';
import { ScheduleDetailPage } from '../pages/seminar/ScheduleDetailPage';
import { SeminarPage } from '../pages/seminar/SeminarPage';
import {
  activityHistory,
  upcomingBirthdays,
  carrotRankingSnapshot,
  defaultProfile,
  mascotMissionGroups,
  mascotSnapshot,
  moreMenuItems,
  scheduleDetails,
} from '../shared/mocks/demo-data';
import { openNativeCamera, restoreCameraCapture } from '../shared/native/camera';
import { scheduleMascotFeedingReminder } from '../shared/native/notifications';
import { cx } from '../shared/utils/cx';
import type {
  CameraCapture,
  CarrotTab,
  FlashTone,
  MoreMenuKey,
  RootScreen,
  ScheduleDetail,
  ScheduleTab,
  Screen,
} from './types';
import * as styles from './App.css';

const CAMERA_HISTORY_KEY = '__mashupCameraPreview';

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
    createSignal<keyof typeof scheduleDetails>('ot');
  const [carrotTab, setCarrotTab] = createSignal<CarrotTab>('crew');
  const [mascotIntroOpen, setMascotIntroOpen] = createSignal(true);
  const [moreEntryScreen, setMoreEntryScreen] = createSignal<RootScreen>('seminar');
  const [flash, setFlash] = createSignal<{ tone: FlashTone; text: string } | null>(null);
  const [cameraCapture, setCameraCapture] = createSignal<CameraCapture | null>(null);
  const [nickname, setNickname] = createSignal(defaultProfile.nickname);
  const [platform, setPlatform] = createSignal(defaultProfile.platform);
  const [studyKey, setStudyKey] = createSignal(defaultProfile.studyKey);
  let flashTimer: ReturnType<typeof window.setTimeout> | undefined;

  const currentScreen = createMemo<RootScreen>(() =>
    screen() === 'mypage' ? 'mypage' : 'seminar',
  );
  const showBottomNav = createMemo(
    () => screen() === 'seminar' || screen() === 'mypage',
  );
  const displayName = createMemo(() => nickname().trim() || defaultProfile.nickname);
  const displayPlatform = createMemo(() => platform().trim() || defaultProfile.platform);
  const activityScore = createMemo(() =>
    activityHistory.reduce((sum, item) => sum + item.points, 0),
  );
  const selectedScheduleDetail = createMemo<ScheduleDetail>(
    () => scheduleDetails[selectedScheduleId()] ?? scheduleDetails.ot,
  );

  const navigate = (nextScreen: RootScreen) => {
    setScreen(nextScreen);
  };

  const showFlash = (tone: FlashTone, text: string) => {
    if (flashTimer) {
      window.clearTimeout(flashTimer);
    }

    setFlash({ tone, text });
    flashTimer = window.setTimeout(() => setFlash(null), 3_200);
  };

  const hasCameraHistoryState = () => Boolean(window.history.state?.[CAMERA_HISTORY_KEY]);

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

    setSelectedScheduleId(scheduleId as keyof typeof scheduleDetails);
    setScheduleTab('all');
    setScreen('schedule-detail');
  };

  const backFromSubPage = () => {
    switch (screen()) {
      case 'schedule-detail':
        setScreen('seminar');
        setScheduleTab('all');
        return;
      case 'carrot':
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
        setScreen('carrot');
        return;
      case 'birthday':
        setScreen('birthday');
        return;
      case 'mascot':
        setMascotIntroOpen(true);
        setScreen('mascot');
        return;
      case 'notifications':
        showFlash('info', '알림 설정은 네이티브 설정 화면과 이어서 붙일 수 있어요.');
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
    showFlash('info', '출석 현황 페이지는 다음 단계에서 이어서 구현할게요.');
  };

  const openCarrotHelp = () => {
    showFlash('info', '2주 동안 모은 당근 수로 개인과 플랫폼 팀 랭킹을 비교하는 화면이에요.');
  };

  const confirmMascotIntro = () => {
    setMascotIntroOpen(false);
  };

  const openMascotMission = () => {
    setMascotIntroOpen(false);
    setScreen('mascot-mission');
  };

  const sendBirthdayMessage = (name: string, message: string) => {
    showFlash('success', `${name}님에게 메시지를 남겼어요. ${message.length}자 전달 완료!`);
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

    if (Capacitor.isNativePlatform()) {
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
      void restoredListener?.remove();
      void notificationListener?.remove();

      if (flashTimer) {
        window.clearTimeout(flashTimer);
      }
    });
  });

  return (
    <div class={styles.appRoot}>
      <div class={cx(styles.phoneShell, screen() === 'login' && styles.phoneShellLogin)}>
        <Show when={flash()}>
          {(currentFlash) => (
            <div
              class={cx(styles.flashToast, styles.flashTone[currentFlash().tone])}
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
                    nickname={displayName()}
                    platform={displayPlatform()}
                    score={activityScore()}
                    onOpenSettings={() => openMore('mypage')}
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
                    onHelp={openCarrotHelp}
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
                <Match when={screen() === 'mascot'}>
                  <MascotPage
                    snapshot={mascotSnapshot}
                    introOpen={mascotIntroOpen()}
                    onBack={backFromSubPage}
                    onConfirmIntro={confirmMascotIntro}
                    onOpenMission={openMascotMission}
                  />
                </Match>
                <Match when={screen() === 'mascot-mission'}>
                  <MascotMissionPage
                    groups={mascotMissionGroups}
                    onBack={backFromSubPage}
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
