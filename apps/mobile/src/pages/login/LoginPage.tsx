import { Button } from '../../shared/ui/button/Button';
import * as styles from './LoginPage.css';

type LoginPageProps = {
  isLoading: boolean;
  onNaverLogin: () => void;
};

export function LoginPage(props: LoginPageProps) {
  return (
    <section class={styles.root}>
      <div class={styles.hero}>
        <div class={styles.brandMark}>M</div>
        <p class={styles.brandLabel}>Mash-Up Mobile Lab</p>
        <h1 class={styles.title}>
          매쉬업 출첵앱에
          <br />
          오신 걸 환영해요
        </h1>
      </div>

      <div class={styles.panel}>
        <Button
          type="button"
          tone="secondary"
          size="hero"
          class={styles.naverButton}
          onClick={props.onNaverLogin}
          disabled={props.isLoading}
        >
          <span class={styles.naverSymbol}>N</span>
          {props.isLoading ? '로그인 중...' : '네이버로 시작하기'}
        </Button>
      </div>
    </section>
  );
}
