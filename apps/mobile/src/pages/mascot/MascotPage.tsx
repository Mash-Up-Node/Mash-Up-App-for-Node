import { For, Show } from 'solid-js';
import type { MascotSnapshot } from '../../app/types';
import { Button } from '../../shared/ui/button/Button';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon24 } from '../../shared/ui/icon-styles.css';
import {
  IconArrowLeft,
  IconBook,
  IconCheckCircle,
  IconPopcorn,
} from '../../shared/ui/icons';
import * as layout from '../../shared/ui/layout/PageLayout.css';
import { cx } from '../../shared/utils/cx';
import { MascotRoomArt } from '../../shared/ui/illustrations';
import * as styles from './MascotPage.css';

type MascotPageProps = {
  snapshot: MascotSnapshot;
  introOpen: boolean;
  onBack: () => void;
  onConfirmIntro: () => void;
  onOpenMission: () => void;
};

export function MascotPage(props: MascotPageProps) {
  return (
    <section class={styles.root}>
      <header class={layout.subPageHeader}>
        <IconButton type="button" tone="plain" size="md" onClick={props.onBack} aria-label="이전 화면으로 돌아가기">
          <IconArrowLeft class={icon24} />
        </IconButton>
        <span />
        <IconButton type="button" tone="accent" size="book" onClick={props.onOpenMission} aria-label="미션 보러가기">
          <IconBook class={icon24} />
        </IconButton>
      </header>

      <h1 class={styles.title}>
        매숑이가 성장한지 <span class={styles.titleAccent}>{props.snapshot.daysGrown}일째</span>
      </h1>

      <div class={styles.shortcutRow}>
        <div class={cx(styles.shortcutCard, styles.shortcutActive)}>
          <span class={cx(styles.shortcutIcon, styles.shortcutIconTone.default)}>
            <IconCheckCircle class={icon24} />
          </span>
          <strong class={styles.shortcutLabel}>출석</strong>
        </div>
        <button
          type="button"
          class={styles.shortcutCard}
          onClick={props.onOpenMission}
        >
          <span class={cx(styles.shortcutIcon, styles.shortcutIconTone.popcorn)}>
            <IconPopcorn class={icon24} />
          </span>
          <strong class={styles.shortcutLabel}>미션</strong>
        </button>
      </div>

      <div class={styles.roomPanel}>
        <MascotRoomArt />
      </div>

      <span class={styles.platformPill}>{props.snapshot.platformLabel}</span>

      <article class={styles.statusCard}>
        <div class={styles.statusHead}>
          <div class={styles.statusMain}>
            <div class={styles.levelBadge}>Lv.{props.snapshot.level}</div>
            <strong class={styles.statusTitle}>{props.snapshot.levelLabel}</strong>
          </div>
          <span class={styles.pointsLeft}>{props.snapshot.pointsLeft}점 남음</span>
        </div>

        <div class={styles.progressTrack}>
          <div class={styles.progressFill} style={{ width: '28%' }} />
        </div>

        <button
          type="button"
          class={styles.feedButton}
          onClick={props.onOpenMission}
        >
          <span class={styles.feedTitle}>팝콘 먹이기</span>
          <small class={styles.feedMeta}>{props.snapshot.popcornOwned}개 보유</small>
        </button>
      </article>

      <Show when={props.introOpen}>
        <div class={styles.introBackdrop}>
          <section class={styles.introSheet}>
            <div class={styles.handle} aria-hidden="true" />
            <h2 class={styles.introTitle}>하루에 4번 매숑이를 만나러 와주세요!</h2>
            <p class={styles.introCopy}>30분마다 팝콘 1개를 받을 수 있어요!</p>

            <div class={styles.rewardGrid}>
              <For each={props.snapshot.visitRewards}>
                {(reward) => (
                  <div class={cx(styles.rewardCard, reward.done && styles.rewardDone)}>
                    <span class={styles.rewardIcon}>
                      <Show when={reward.done} fallback={<IconPopcorn class={icon24} />}>
                        <IconCheckCircle class={icon24} />
                      </Show>
                    </span>
                    <strong class={styles.rewardLabel}>{reward.title}</strong>
                    <span class={styles.rewardMeta}>{reward.valueLabel}</span>
                  </div>
                )}
              </For>
            </div>

            <Button type="button" tone="gradient" size="hero" onClick={props.onConfirmIntro}>
              확인
            </Button>
          </section>
        </div>
      </Show>
    </section>
  );
}
