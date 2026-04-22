import { cx } from '../../shared/utils/cx';
import * as styles from './MenuSheet.css';

type MenuSheetProps = {
  open: boolean;
  onClose: () => void;
  onOpenAllSchedule: () => void;
  onOpenMyPage: () => void;
  onLogout: () => void;
};

export function MenuSheet(props: MenuSheetProps) {
  if (!props.open) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        class={styles.backdrop}
        onClick={props.onClose}
        aria-label="메뉴 닫기"
      />
      <div class={styles.sheet}>
        <button type="button" class={styles.action} onClick={props.onOpenAllSchedule}>
          전체 일정 보기
        </button>
        <button type="button" class={styles.action} onClick={props.onOpenMyPage}>
          마이페이지로 이동
        </button>
        <button type="button" class={cx(styles.action, styles.danger)} onClick={props.onLogout}>
          로그아웃
        </button>
      </div>
    </>
  );
}
