import { Button } from '../../shared/ui/button/Button';
import { cx } from '../../shared/utils/cx';
import * as styles from './LoginPage.css';

type LoginPageProps = {
  nickname: string;
  platform: string;
  studyKey: string;
  onNicknameInput: (value: string) => void;
  onPlatformInput: (value: string) => void;
  onStudyKeyInput: (value: string) => void;
  onStart: () => void;
};

export function LoginPage(props: LoginPageProps) {
  return (
    <section class={styles.root}>
      <div class={styles.top}>
        <div class={styles.brandBadge}>Mash-Up</div>
        <h1 class={styles.title}>
          서버 스터디용 테스트
          <br />
          모바일 웹
        </h1>
        <p class={styles.copy}>
          원본 앱의 부드러운 톤과 구조를 살려서 로그인, 세미나 메인, 마이페이지
          흐름을 먼저 검증할 수 있게 구성했습니다.
        </p>

        <div class={styles.previewGrid}>
          <div class={cx(styles.previewCard, styles.previewTone.primary)}>
            <span class={styles.previewEyebrow}>다음 세미나</span>
            <strong class={styles.previewValue}>11일</strong>
            <p class={styles.previewMeta}>Workshop 2026.03.28</p>
          </div>
          <div class={cx(styles.previewCard, styles.previewTone.secondary)}>
            <span class={styles.previewEyebrow}>활동 점수</span>
            <strong class={styles.previewValue}>2점</strong>
            <p class={styles.previewMeta}>{props.platform} 플랫폼</p>
          </div>
        </div>
      </div>

      <div class={styles.panel}>
        <div class={styles.panelHead}>
          <h2 class={styles.panelTitle}>로그인</h2>
          <p class={styles.panelCopy}>테스트 계정처럼 바로 시작할 수 있게 간단하게 준비했습니다.</p>
        </div>

        <label class={styles.field}>
          <span class={styles.fieldLabel}>이름</span>
          <input
            class={styles.input}
            value={props.nickname}
            onInput={(event) =>
              props.onNicknameInput(event.currentTarget.value)
            }
            placeholder="예: 박민수"
          />
        </label>

        <label class={styles.field}>
          <span class={styles.fieldLabel}>플랫폼</span>
          <input
            class={styles.input}
            value={props.platform}
            onInput={(event) =>
              props.onPlatformInput(event.currentTarget.value)
            }
            placeholder="예: Node"
          />
        </label>

        <label class={styles.field}>
          <span class={styles.fieldLabel}>스터디 키</span>
          <input
            class={styles.input}
            type="password"
            value={props.studyKey}
            onInput={(event) =>
              props.onStudyKeyInput(event.currentTarget.value)
            }
            placeholder="테스트용 키 입력"
          />
        </label>

        <Button type="button" tone="primary" onClick={props.onStart}>
          테스트 시작하기
        </Button>
      </div>
    </section>
  );
}
