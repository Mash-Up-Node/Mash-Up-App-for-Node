import { useNavigate } from '@solidjs/router';
import { createSignal, onMount } from 'solid-js';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import { useAuth } from '../../app/providers/AuthProvider';
import {
  getNotificationPermissionSnapshot,
  requestNotificationPermission,
  type NotificationPermissionSnapshot,
} from '../../shared/native/notifications';
import { SettingsPage } from './SettingsPage';

function describeNotificationPermission(
  permission: NotificationPermissionSnapshot | null,
) {
  if (!permission) {
    return '알림 권한 상태를 확인하고 있어요';
  }

  if (permission.enabled) {
    return '세미나와 매숑이 알림을 받을 수 있어요';
  }

  return '스위치를 눌러 알림 권한을 요청할 수 있어요';
}

export function SettingsRoute() {
  const navigate = useNavigate();
  const goBack = useBackNavigation(routes.more);
  const auth = useAuth();
  const { showFlash } = useAppServices();
  const [permission, setPermission] =
    createSignal<NotificationPermissionSnapshot | null>(null);
  const [isPending, setIsPending] = createSignal(false);

  const refreshPermission = async () => {
    setPermission(await getNotificationPermissionSnapshot());
  };

  onMount(() => {
    void refreshPermission();
  });

  const requestPermission = async () => {
    setIsPending(true);

    try {
      const result = await requestNotificationPermission();

      setPermission(result.permission);
      showFlash(result.ok ? 'success' : 'error', result.message);
    } finally {
      setIsPending(false);
    }
  };

  const logout = async () => {
    await auth.signOut();
    showFlash('success', '로그아웃되었어요.');
    navigate(routes.login, { replace: true });
  };

  return (
    <SettingsPage
      notificationEnabled={Boolean(permission()?.enabled)}
      notificationPending={isPending()}
      notificationDescription={describeNotificationPermission(permission())}
      onBack={goBack}
      onToggleNotification={requestPermission}
      onLogout={logout}
    />
  );
}
