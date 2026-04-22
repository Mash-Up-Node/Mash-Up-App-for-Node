import { For, Show } from 'solid-js';
import type { ScheduleTab } from '../../app/types';
import { weekHighlights } from '../../shared/mocks/demo-data';
import { Button } from '../../shared/ui/button/Button';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { IconMenu } from '../../shared/ui/icons';
import { MascotHeroArt } from '../../shared/ui/illustrations';
import { cx } from '../../shared/utils/cx';
import { ScheduleTimeline } from './ScheduleTimeline';
import * as styles from './SeminarPage.css';

type SeminarPageProps = {
  tab: ScheduleTab;
  onTabChange: (tab: ScheduleTab) => void;
  onOpenMore: () => void;
  onFeedMascot: () => void;
  onOpenScheduleDetail: (scheduleId: string) => void;
};

export function SeminarPage(props: SeminarPageProps) {
  return (
    <section class={styles.root}>
      <header class={styles.heroHeader}>
        <div class={styles.heroHeaderCopy}>
          <h1 class={styles.heroTitle}>
            다음 세미나 일정까지
            <br />
            <span class={styles.heroAccent}>11일</span> 남았습니다!
          </h1>
        </div>

        <IconButton type="button" tone="plain" size="lg" onClick={props.onOpenMore} aria-label="메뉴 열기">
          <IconMenu class={icon24} />
        </IconButton>
      </header>

      <div class={styles.tabRow}>
        <button
          type="button"
          class={cx(styles.tabButton, styles.tabButtonState[props.tab === 'week' ? 'active' : 'inactive'])}
          onClick={() => props.onTabChange('week')}
        >
          이번 주 일정
        </button>
        <button
          type="button"
          class={cx(styles.tabButton, styles.tabButtonState[props.tab === 'all' ? 'active' : 'inactive'])}
          onClick={() => props.onTabChange('all')}
        >
          전체 일정
        </button>
      </div>

      <Show
        when={props.tab === 'week'}
        fallback={<ScheduleTimeline onSelectSchedule={props.onOpenScheduleDetail} />}
      >
        <section class={styles.weekPanel}>
          <div class={styles.heroArtWrap}>
            <MascotHeroArt />
          </div>

          <h2 class={styles.heroCaption}>이번주는 자유다..!</h2>

          <Button type="button" tone="gradient" onClick={props.onFeedMascot}>
            매송이 밥주러 가기
          </Button>

          <div class={styles.highlightList}>
            <For each={weekHighlights}>
              {(item) => (
                <article class={styles.highlightCard}>
                  <span class={styles.highlightBadge}>{item.badge}</span>
                  <strong class={styles.highlightTitle}>{item.title}</strong>
                  <p class={styles.highlightBody}>{item.time}</p>
                  <small class={styles.highlightBody}>{item.location}</small>
                </article>
              )}
            </For>
          </div>
        </section>
      </Show>
    </section>
  );
}
