import { Capacitor } from '@capacitor/core';
import {
  Camera,
  CameraResultType,
  CameraSource,
  type Photo,
} from '@capacitor/camera';
import type { CameraCapture } from '../../app/types';

type NativeCameraResult =
  | { status: 'captured'; capture: CameraCapture }
  | { status: 'cancelled' }
  | { status: 'error'; message: string };

function toCapture(photo: Pick<Photo, 'webPath' | 'dataUrl' | 'path' | 'format'>, source: CameraCapture['source']) {
  const url = photo.webPath ?? photo.dataUrl ?? photo.path;

  if (!url) {
    return null;
  }

  return {
    url,
    format: photo.format,
    source,
  } satisfies CameraCapture;
}

function isCancelled(error: unknown) {
  if (!(error instanceof Error)) {
    return false;
  }

  const message = error.message.toLowerCase();

  return (
    message.includes('cancel') ||
    message.includes('canceled') ||
    message.includes('cancelled') ||
    message.includes('no image picked')
  );
}

async function ensureCameraPermission() {
  if (!Capacitor.isNativePlatform()) {
    return true;
  }

  const permissions = await Camera.checkPermissions();

  if (permissions.camera === 'granted') {
    return true;
  }

  const requested = await Camera.requestPermissions({ permissions: ['camera'] });

  return requested.camera === 'granted';
}

export async function openNativeCamera(): Promise<NativeCameraResult> {
  try {
    const granted = await ensureCameraPermission();

    if (!granted) {
      return {
        status: 'error',
        message: '카메라 권한이 필요해요. 기기 설정에서 카메라 접근을 허용해 주세요.',
      };
    }

    const photo = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera,
      saveToGallery: false,
      promptLabelHeader: '카메라 열기',
      promptLabelPhoto: '사진 보관함',
      promptLabelPicture: '사진 촬영',
      promptLabelCancel: '취소',
    });

    const capture = toCapture(photo, 'camera');

    if (!capture) {
      return {
        status: 'error',
        message: '촬영한 사진을 불러오지 못했어요.',
      };
    }

    return {
      status: 'captured',
      capture,
    };
  } catch (error) {
    if (isCancelled(error)) {
      return { status: 'cancelled' };
    }

    return {
      status: 'error',
      message: '카메라를 열지 못했어요. 권한과 기기 상태를 확인해 주세요.',
    };
  }
}

export function restoreCameraCapture(payload: unknown) {
  if (!payload || typeof payload !== 'object') {
    return null;
  }

  return toCapture(payload as Pick<Photo, 'webPath' | 'dataUrl' | 'path' | 'format'>, 'restored');
}
