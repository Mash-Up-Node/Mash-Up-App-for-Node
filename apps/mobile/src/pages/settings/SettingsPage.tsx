import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon26 } from '../../shared/ui/icon-styles.css';
import { IconArrowLeft } from '../../shared/ui/icons';
import * as layout from '../../shared/ui/layout/PageLayout.css';
import { SwitchControl } from '../../shared/ui/switch/SwitchControl';
import { cx } from '../../shared/utils/cx';
import * as styles from './SettingsPage.css';

type SettingsPageProps = {
  notificationEnabled: boolean;
  notificationPending: boolean;
  notificationDescription: string;
  onBack: () => void;
  onToggleNotification: () => void;
  onLogout: () => void;
};

export function SettingsPage(props: SettingsPageProps) {
  return (
    <section class={styles.root}>
      <header class={cx(layout.subPageHeader, layout.centeredSubPageHeader)}>
        <IconButton
          type="button"
          tone="plain"
          size="md"
          onClick={props.onBack}
          aria-label="이전 화면으로 돌아가기"
        >
          <IconArrowLeft class={icon26} />
        </IconButton>
        <strong class={layout.subPageTitle}>설정</strong>
        <span class={layout.subPageSpacer} aria-hidden="true" />
      </header>

      <div class={styles.list}>
        <div class={styles.row}>
          <div class={styles.rowText}>
            <strong class={styles.rowTitle}>알림 설정</strong>
            <span class={styles.rowDescription}>
              {props.notificationDescription}
            </span>
          </div>
          <SwitchControl
            checked={props.notificationEnabled}
            disabled={props.notificationPending}
            ariaLabel="알림 권한 요청"
            onClick={props.onToggleNotification}
          />
        </div>

        <button type="button" class={styles.rowButton} onClick={props.onLogout}>
          <span class={styles.rowText}>
            <strong class={styles.logoutTitle}>로그아웃</strong>
            <span class={styles.rowDescription}>
              현재 계정에서 로그아웃합니다
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
