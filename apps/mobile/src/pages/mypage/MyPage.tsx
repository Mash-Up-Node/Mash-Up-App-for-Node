import { For } from 'solid-js';
import { activityHistory } from '../../shared/mocks/demo-data';
import { Button } from '../../shared/ui/button/Button';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { IconGear, StatusFace } from '../../shared/ui/icons';
import { ActivityCardArt } from '../../shared/ui/illustrations';
import { cx } from '../../shared/utils/cx';
import * as styles from './MyPage.css';

type MyPageProps = {
  nickname: string;
  platform: string;
  score: number;
  onOpenSettings: () => void;
};

export function MyPage(props: MyPageProps) {
  return (
    <section class={styles.root}>
      <header class={styles.header}>
        <div>
          <h1 class={styles.profileTitle}>{props.nickname}</h1>
        </div>
        <IconButton type="button" tone="plain" size="lg" aria-label="설정" onClick={props.onOpenSettings}>
          <IconGear class={icon24} />
        </IconButton>
      </header>

      <section class={styles.introBlock}>
        <div>
          <h2 class={styles.sectionTitle}>내 소개</h2>
          <p class={styles.introText}>아직 소개글이 없어요</p>
        </div>
        <Button type="button" tone="subtle" size="compact" fullWidth={false}>
          편집
        </Button>
      </section>

      <section class={styles.scorePanel}>
        <span class={styles.scoreLabel}>활동 점수</span>
        <strong class={styles.scoreValue}>{props.score}점</strong>
      </section>

      <section class={styles.activitySection}>
        <h2 class={styles.sectionTitle}>활동 카드</h2>
        <article class={styles.activityCard}>
          <div class={styles.activityCardHead}>
            <span>16기</span>
            <span>활동 중</span>
          </div>

          <div class={styles.activityArt}>
            <ActivityCardArt />
          </div>

          <strong class={styles.activityName}>{props.nickname}</strong>
          <span class={styles.activityPlatform}>{props.platform}</span>
        </article>

        <div class={styles.activityIndicator} aria-hidden="true" />
      </section>

      <section class={styles.historySection}>
        <h2 class={styles.sectionTitle}>활동 히스토리</h2>
        <div class={styles.historyChip}>16기</div>

        <div class={styles.historyList}>
          <For each={activityHistory}>
            {(entry) => (
              <article class={styles.historyItem}>
                <div class={cx(styles.historyIcon, styles.historyIconTone[entry.tone])}>
                  <StatusFace tone={entry.tone} />
                </div>

                <div class={styles.historyCopy}>
                  <strong class={styles.historyTitle}>{entry.title}</strong>
                  <p class={styles.historySubtitle}>{entry.subtitle}</p>
                </div>

                <div class={styles.historyPoints}>
                  <strong
                    class={cx(
                      styles.historyPointsValue,
                      styles.historyPointsTone[entry.points > 0 ? 'positive' : 'muted'],
                    )}
                  >
                    {entry.points > 0 ? `+${entry.points}점` : `${entry.points}점`}
                  </strong>
                  <span class={styles.historyPointsTotal}>{entry.total}</span>
                </div>
              </article>
            )}
          </For>
        </div>
      </section>
    </section>
  );
}
