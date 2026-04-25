import { Button } from '../../shared/ui/button/Button';
import { IconArrowLeft } from '../../shared/ui/icons';
import * as styles from './SignupCodePage.css';

type SignupCodePageProps = {
  inviteCode: string;
  isLoading: boolean;
  errorMessage?: string;
  onInviteCodeInput: (value: string) => void;
  onSubmit: () => void;
  onLogout: () => void;
};

export function SignupCodePage(props: SignupCodePageProps) {
  const canSubmit = () =>
    props.inviteCode.trim().length > 0 && !props.isLoading;

  return (
    <section class={styles.root}>
      <header class={styles.header}>
        <button
          type="button"
          class={styles.headerButton}
          aria-label="로그인으로 돌아가기"
          onClick={props.onLogout}
        >
          <IconArrowLeft class={styles.headerIcon} />
        </button>
        <h1 class={styles.headerTitle}>회원가입</h1>
        <button
          type="button"
          class={styles.closeButton}
          aria-label="회원가입 닫기"
          onClick={props.onLogout}
        >
          ×
        </button>
      </header>

      <div class={styles.content}>
        <h2 class={styles.title}>가입코드를 입력해주세요</h2>

        <label class={styles.field}>
          <span class={styles.fieldLabel}>가입코드</span>
          <input
            class={props.errorMessage ? styles.inputError : styles.input}
            value={props.inviteCode}
            autocomplete="one-time-code"
            autocapitalize="characters"
            spellcheck={false}
            inputmode="text"
            placeholder="NOABWOSN"
            onInput={(event) =>
              props.onInviteCodeInput(event.currentTarget.value.toUpperCase())
            }
          />
          {props.errorMessage ? (
            <p class={styles.errorMessage}>{props.errorMessage}</p>
          ) : null}
        </label>
      </div>

      <footer class={styles.footer}>
        <Button
          type="button"
          size="hero"
          tone="primary"
          disabled={!canSubmit()}
          onClick={props.onSubmit}
        >
          {props.isLoading ? '확인 중...' : '완료'}
        </Button>
        <button
          type="button"
          class={styles.logoutButton}
          onClick={props.onLogout}
        >
          로그아웃
        </button>
      </footer>
    </section>
  );
}
