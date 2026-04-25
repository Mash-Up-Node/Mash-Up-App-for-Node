import { App as CapacitorApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Router, useLocation, useNavigate } from '@solidjs/router';
import {
  type Accessor,
  Show,
  createEffect,
  createMemo,
  onCleanup,
  onMount,
} from 'solid-js';
import { AppRoutes } from './AppRoutes';
import { isBottomNavRoute, isRootRoute, routes } from './navigation/routes';
import {
  AppServicesProvider,
  CAMERA_HISTORY_KEY,
  useAppServices,
} from './providers/AppServicesProvider';
import { AuthProvider, useAuth } from './providers/AuthProvider';
import { ProfileProvider, useProfile } from './providers/ProfileProvider';
import { CameraPreviewSheet } from '../features/camera/CameraPreviewSheet';
import { BottomNav } from '../features/navigation/BottomNav';
import {
  openNativeCamera,
  restoreCameraCapture,
} from '../shared/native/camera';
import { NAVER_CALLBACK_PATH } from '../features/auth/model/naver-oauth';
import { cx } from '../shared/utils/cx';
import type { FlashTone, RootScreen } from './types';
import * as styles from './App.css';

function AppShell(props: { children?: import('solid-js').JSX.Element }) {
  const location = useLocation();
  const navigate = useNavigate();
  const services = useAppServices();

  const showBottomNav = createMemo(() => isBottomNavRoute(location.pathname));
  const currentRootScreen = createMemo<RootScreen>(() =>
    location.pathname === routes.mypage ? 'mypage' : 'seminar',
  );

  const hasCameraHistoryState = () =>
    Boolean(window.history.state?.[CAMERA_HISTORY_KEY]);

  const openCamera = async () => {
    services.showFlash('info', '카메라를 여는 중이에요.');

    const result = await openNativeCamera();

    if (result.status === 'captured') {
      services.presentCameraCapture(result.capture);
      services.showFlash('success', '촬영한 사진을 불러왔어요.');
      return;
    }

    if (result.status === 'error') {
      services.showFlash('error', result.message);
    }
  };

  onMount(() => {
    const handlePopState = () => {
      if (!hasCameraHistoryState()) {
        services.closeCameraPreview(false);
      }
    };

    window.addEventListener('popstate', handlePopState);

    let restoredListener: { remove: () => Promise<void> } | undefined;
    let notificationListener: { remove: () => Promise<void> } | undefined;
    let backButtonListener: { remove: () => Promise<void> } | undefined;
    let appUrlOpenListener: { remove: () => Promise<void> } | undefined;

    if (Capacitor.isNativePlatform()) {
      void CapacitorApp.addListener('backButton', () => {
        if (services.cameraCapture()) {
          services.closeCameraPreview(false);
          return;
        }

        if (
          isRootRoute(location.pathname) ||
          location.pathname === routes.login
        ) {
          void CapacitorApp.exitApp();
          return;
        }

        navigate(-1);
      }).then((listener) => {
        backButtonListener = listener;
      });

      void CapacitorApp.addListener('appUrlOpen', (event) => {
        const callbackUrl = new URL(event.url);
        const pathname = `/${callbackUrl.host}${callbackUrl.pathname}`;

        if (pathname !== NAVER_CALLBACK_PATH) {
          return;
        }

        void Browser.close().catch(() => undefined);

        navigate(`${routes.naverCallback}${callbackUrl.search}`, {
          replace: true,
        });
      }).then((listener) => {
        appUrlOpenListener = listener;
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
          services.showFlash('error', '복구된 카메라 결과를 읽지 못했어요.');
          return;
        }

        services.presentCameraCapture(restored);
        services.showFlash('info', '촬영 결과를 복구했어요.');
      }).then((listener) => {
        restoredListener = listener;
      });

      void LocalNotifications.addListener('localNotificationReceived', () => {
        services.showFlash('success', '매숑이 알림이 도착했어요.');
      }).then((listener) => {
        notificationListener = listener;
      });
    }

    onCleanup(() => {
      window.removeEventListener('popstate', handlePopState);
      void backButtonListener?.remove();
      void appUrlOpenListener?.remove();
      void restoredListener?.remove();
      void notificationListener?.remove();
    });
  });

  return (
    <div class={styles.appRoot}>
      <div
        class={cx(
          styles.phoneShell,
          (location.pathname === routes.login ||
            location.pathname === routes.naverCallback ||
            location.pathname === routes.signup) &&
            styles.phoneShellLogin,
        )}
      >
        <Show when={services.flash()}>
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

        {props.children}

        <Show when={showBottomNav()}>
          <BottomNav
            screen={currentRootScreen()}
            onNavigate={(screen) =>
              navigate(screen === 'mypage' ? routes.mypage : routes.seminar)
            }
            onCenterAction={openCamera}
          />
        </Show>

        <CameraPreviewSheet
          capture={services.cameraCapture()}
          onClose={() => services.closeCameraPreview(true)}
          onRetake={openCamera}
        />
      </div>
    </div>
  );
}

function AppRoot(props: { children?: import('solid-js').JSX.Element }) {
  return (
    <AppServicesProvider>
      <AuthProvider>
        <ProfileProvider>
          <AuthProfileBridge />
          <AppShell>{props.children}</AppShell>
        </ProfileProvider>
      </AuthProvider>
    </AppServicesProvider>
  );
}

function AuthProfileBridge() {
  const auth = useAuth();
  const profile = useProfile();

  createEffect(() => {
    const member = auth.member();

    if (!member) {
      profile.resetProfile();
      return;
    }

    profile.setNickname(member.name);

    if (member.platformLabel) {
      profile.setPlatform(member.platformLabel);
    }

    if (member.generationNumber) {
      profile.setStudyKey(`${member.generationNumber}기`);
    }
  });

  return null;
}

export function App() {
  return (
    <Router root={AppRoot}>
      <AppRoutes />
    </Router>
  );
}
