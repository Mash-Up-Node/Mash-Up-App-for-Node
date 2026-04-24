import {
  type Accessor,
  type JSX,
  createContext,
  createSignal,
  onCleanup,
  useContext,
} from 'solid-js';
import type { CameraCapture, FlashTone } from '../types';

type FlashState = {
  tone: FlashTone;
  text: string;
};

type AppServices = {
  flash: Accessor<FlashState | null>;
  cameraCapture: Accessor<CameraCapture | null>;
  presentCameraCapture: (capture: CameraCapture, pushHistory?: boolean) => void;
  closeCameraPreview: (preferHistory?: boolean) => void;
  showFlash: (tone: FlashTone, text: string) => void;
  scrollToTop: () => void;
};

const AppServicesContext = createContext<AppServices>();

export const CAMERA_HISTORY_KEY = '__mashupCameraPreview';

export function AppServicesProvider(props: { children: JSX.Element }) {
  const [flash, setFlash] = createSignal<FlashState | null>(null);
  const [cameraCapture, setCameraCapture] = createSignal<CameraCapture | null>(
    null,
  );
  let flashTimer: number | undefined;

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

  onCleanup(() => {
    if (flashTimer) {
      window.clearTimeout(flashTimer);
    }
  });

  return (
    <AppServicesContext.Provider
      value={{
        flash,
        cameraCapture,
        presentCameraCapture,
        closeCameraPreview,
        showFlash,
        scrollToTop,
      }}
    >
      {props.children}
    </AppServicesContext.Provider>
  );
}

export function useAppServices() {
  const services = useContext(AppServicesContext);

  if (!services) {
    throw new Error('useAppServices must be used within AppServicesProvider');
  }

  return services;
}
