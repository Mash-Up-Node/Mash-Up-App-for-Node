import { Capacitor } from '@capacitor/core';
import type { PermissionState } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

type NativeActionFeedback = {
  ok: boolean;
  message: string;
};

export type NotificationPermissionSnapshot = {
  display: PermissionState;
  enabled: boolean;
  canRequest: boolean;
};

const REMINDER_CHANNEL_ID = 'mashup-reminders';

let channelReady = false;

function createNotificationPermissionSnapshot(
  display: PermissionState,
): NotificationPermissionSnapshot {
  return {
    display,
    enabled: display === 'granted',
    canRequest: display !== 'granted',
  };
}

export async function getNotificationPermissionSnapshot(): Promise<NotificationPermissionSnapshot> {
  try {
    const permission = await LocalNotifications.checkPermissions();

    return createNotificationPermissionSnapshot(permission.display);
  } catch {
    return createNotificationPermissionSnapshot('denied');
  }
}

export async function requestNotificationPermission(): Promise<
  NativeActionFeedback & { permission: NotificationPermissionSnapshot }
> {
  try {
    const permission = await LocalNotifications.requestPermissions();
    const snapshot = createNotificationPermissionSnapshot(permission.display);

    if (!snapshot.enabled) {
      return {
        ok: false,
        message:
          '알림 권한이 꺼져 있어요. 기기 설정에서 알림을 허용해 주세요.',
        permission: snapshot,
      };
    }

    return {
      ok: true,
      message: '알림 권한이 켜졌어요.',
      permission: snapshot,
    };
  } catch {
    const snapshot = createNotificationPermissionSnapshot('denied');

    return {
      ok: false,
      message: '알림 권한을 요청하지 못했어요. 기기 설정을 확인해 주세요.',
      permission: snapshot,
    };
  }
}

async function ensureDisplayPermission() {
  const current = await LocalNotifications.checkPermissions();

  if (
    current.display === 'prompt' ||
    current.display === 'prompt-with-rationale'
  ) {
    return LocalNotifications.requestPermissions();
  }

  return current;
}

async function ensureAndroidChannel() {
  if (Capacitor.getPlatform() !== 'android' || channelReady) {
    return;
  }

  await LocalNotifications.createChannel({
    id: REMINDER_CHANNEL_ID,
    name: 'Mash-Up Reminders',
    description: 'Mash-Up 모바일 스터디 리마인더 채널',
    importance: 4,
    visibility: 1,
  });

  channelReady = true;
}

export async function scheduleMascotFeedingReminder(): Promise<NativeActionFeedback> {
  try {
    const permission = await ensureDisplayPermission();

    if (permission.display !== 'granted') {
      return {
        ok: false,
        message: '알림 권한이 꺼져 있어요. 기기 설정에서 알림을 허용해 주세요.',
      };
    }

    await ensureAndroidChannel();

    const id = Date.now() % 2_147_483_647;

    await LocalNotifications.schedule({
      notifications: [
        {
          id,
          title: '지금 매숑이가 배고파요',
          body: '매숑에게 팝콘을 주고 성장을 도와주세요!',
          schedule: { at: new Date(Date.now() + 1_200) },
          channelId: Capacitor.getPlatform() === 'android' ? REMINDER_CHANNEL_ID : undefined,
        },
      ],
    });

    return {
      ok: true,
      message: Capacitor.isNativePlatform()
        ? '1초 뒤에 로컬 알림을 보낼게요.'
        : '브라우저 알림을 바로 보낼게요.',
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : '알림을 보내지 못했어요.';

    return {
      ok: false,
      message: message.includes('not supported')
        ? '이 환경에서는 알림을 지원하지 않아요.'
        : '알림을 보내지 못했어요. 권한과 기기 설정을 확인해 주세요.',
    };
  }
}
