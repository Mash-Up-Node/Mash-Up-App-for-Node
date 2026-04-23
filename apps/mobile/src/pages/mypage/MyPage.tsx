import { For, Show } from 'solid-js';
import type { ActivityCardSnapshot, ActivityEntry, MyPageSnapshot } from '../../app/types';
import { Button } from '../../shared/ui/button/Button';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon16, icon24 } from '../../shared/ui/icon-styles.css';
import { IconCake, IconGear } from '../../shared/ui/icons';
import { ActivityProfileCard } from './ActivityProfileCard';
import { ActivityHistoryBadge, InlineLinkIcon } from './MyPageArt';
import * as styles from './MyPage.css';
import { cx } from '../../shared/utils/cx';

type MyPageProps = {
  snapshot: MyPageSnapshot;
  nickname: string;
  cards: ActivityCardSnapshot[];
  activeCardIndex: number;
  history: ActivityEntry[];
  onOpenSettings: () => void;
  onOpenActivityCard: () => void;
  onSelectActivityCard: (index: number) => void;
  onEditIntro: () => void;
};

export function MyPage(props: MyPageProps) {
  const activeCard = () => props.cards[props.activeCardIndex] ?? props.cards[0];
  const intro = () => props.snapshot.intro;
  const isIntroEmpty = () => !intro().bio && intro().chips.length === 0;

  return (
    <section class={styles.root}>
      <header class={styles.header}>
        <h1 class={styles.profileTitle}>{props.nickname}</h1>
        <IconButton type="button" tone="plain" size="lg" aria-label="설정" onClick={props.onOpenSettings}>
          <IconGear class={icon24} />
        </IconButton>
      </header>

      <section class={styles.introSection}>
        <div class={styles.introHeader}>
          <h2 class={styles.sectionTitle}>내 소개</h2>
          <Button
            type="button"
            tone="subtle"
            size="compact"
            fullWidth={false}
            class={styles.editButton}
            onClick={props.onEditIntro}
          >
            편집
          </Button>
        </div>

        <Show
          when={!isIntroEmpty()}
          fallback={<p class={styles.introEmpty}>아직 소개글이 없어요</p>}
        >
          <div class={styles.introContent}>
            <Show when={intro().birthLabel}>
              <div class={styles.birthRow}>
                <IconCake class={styles.inlineIcon} />
                <span>{intro().birthLabel}</span>
              </div>
            </Show>
            <Show when={intro().bio}>
              <p class={styles.bio}>{intro().bio}</p>
            </Show>
            <div class={styles.chipList}>
              <For each={intro().chips}>
                {(chip) => (
                  <span class={styles.chip}>
                    <Show when={chip.icon === 'cake'}>
                      <IconCake class={cx(styles.inlineIcon, icon16)} />
                    </Show>
                    <Show when={chip.icon === 'link'}>
                      <InlineLinkIcon class={cx(styles.inlineIcon, icon16)} />
                    </Show>
                    <span>{chip.label}</span>
                  </span>
                )}
              </For>
            </div>
          </div>
        </Show>
      </section>

      <section class={styles.scoreSection}>
        <h2 class={styles.sectionTitle}>활동 점수</h2>
        <div class={styles.scorePanel}>
          <span class={styles.scoreLabel}>활동 점수</span>
          <strong class={styles.scoreValue}>{props.snapshot.score}점</strong>
        </div>
      </section>

      <section class={styles.activitySection}>
        <h2 class={styles.sectionTitle}>활동 카드</h2>
        <button
          type="button"
          class={styles.cardButton}
          aria-label={`${activeCard().generationLabel} 활동 카드 보기`}
          onClick={props.onOpenActivityCard}
        >
          <ActivityProfileCard card={activeCard()} nickname={props.nickname} compact />
        </button>

        <div class={styles.activityDots} aria-label="활동 카드 선택">
          <For each={props.cards}>
            {(_card, index) => (
              <button
                type="button"
                class={cx(styles.dotButton, props.activeCardIndex === index() && styles.dotActive)}
                aria-label={`활동 카드 ${index() + 1} 보기`}
                onClick={() => props.onSelectActivityCard(index())}
              />
            )}
          </For>
        </div>
      </section>

      <section class={styles.historySection}>
        <h2 class={styles.sectionTitle}>활동 히스토리</h2>
        <div class={styles.generationChip}>{props.snapshot.historyGenerationLabel}</div>

        <div class={styles.historyList}>
          <For each={props.history}>
            {(entry) => {
              const deltaTone = () =>
                entry.points > 0 ? 'positive' : entry.points < 0 ? 'negative' : 'neutral';
              const deltaLabel = () => (entry.points > 0 ? `+${entry.points}점` : `${entry.points}점`);

              return (
                <article class={styles.historyItem}>
                  <ActivityHistoryBadge icon={entry.icon} class={styles.historyIcon} />

                  <div class={styles.historyContent}>
                    <strong class={styles.historyTitle}>{entry.title}</strong>
                    <span class={styles.historySubtitle}>{entry.subtitle}</span>
                  </div>

                  <div class={styles.historyScore}>
                    <strong class={cx(styles.historyDelta, styles.historyDeltaTone[deltaTone()])}>
                      {deltaLabel()}
                    </strong>
                    <span class={styles.historyTotal}>{entry.total}</span>
                  </div>
                </article>
              );
            }}
          </For>
        </div>
      </section>
    </section>
  );
}
