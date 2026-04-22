import type { RootScreen } from '../../app/types';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { IconCamera, IconMonitor, IconUser } from '../../shared/ui/icons';
import { cx } from '../../shared/utils/cx';
import * as styles from './BottomNav.css';

type BottomNavProps = {
  screen: RootScreen;
  onNavigate: (screen: RootScreen) => void;
  onCenterAction: () => void;
};

export function BottomNav(props: BottomNavProps) {
  return (
    <nav class={styles.root}>
      <button
        type="button"
        class={cx(styles.navItem, styles.navItemState[props.screen === 'seminar' ? 'active' : 'inactive'])}
        onClick={() => props.onNavigate('seminar')}
      >
        <IconMonitor class={icon24} />
        <span>세미나</span>
      </button>

      <button
        type="button"
        class={styles.navFab}
        onClick={props.onCenterAction}
        aria-label="카메라 열기"
      >
        <IconCamera class={icon24} />
      </button>

      <button
        type="button"
        class={cx(styles.navItem, styles.navItemState[props.screen === 'mypage' ? 'active' : 'inactive'])}
        onClick={() => props.onNavigate('mypage')}
      >
        <IconUser class={icon24} />
        <span>마이페이지</span>
      </button>
    </nav>
  );
}
