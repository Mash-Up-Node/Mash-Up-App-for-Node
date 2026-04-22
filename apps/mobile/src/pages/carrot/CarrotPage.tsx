import { For } from 'solid-js';
import type { CarrotRankingSnapshot, CarrotTab } from '../../app/types';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon16, icon24, icon26 } from '../../shared/ui/icon-styles.css';
import {
  IconArrowLeft,
  IconCarrot,
  IconChevronDown,
  IconQuestion,
} from '../../shared/ui/icons';
import * as layout from '../../shared/ui/layout/PageLayout.css';
import { CarrotHeroArt } from '../../shared/ui/illustrations';
import { cx } from '../../shared/utils/cx';
import * as styles from './CarrotPage.css';

type CarrotPageProps = {
  snapshot: CarrotRankingSnapshot;
  tab: CarrotTab;
  onBack: () => void;
  onTabChange: (tab: CarrotTab) => void;
  onHelp: () => void;
};

export function CarrotPage(props: CarrotPageProps) {
  const entries = () => (props.tab === 'crew' ? props.snapshot.crew : props.snapshot.platform);

  return (
    <section class={styles.root}>
      <header class={cx(layout.subPageHeader, layout.centeredSubPageHeader)}>
        <IconButton type="button" tone="plain" size="md" onClick={props.onBack} aria-label="이전 화면으로 돌아가기">
          <IconArrowLeft class={icon26} />
        </IconButton>
        <strong class={layout.subPageTitle}>당근 흔들기</strong>
        <IconButton type="button" tone="question" size="md" onClick={props.onHelp} aria-label="도움말 보기">
          <IconQuestion class={icon24} />
        </IconButton>
      </header>

      <div class={styles.heroWrap}>
        <CarrotHeroArt />
      </div>

      <p class={styles.motto}>{props.snapshot.motto}</p>

      <section class={styles.rankingPanel}>
        <h2 class={styles.sectionTitle}>2주의 당근 랭킹</h2>
        <strong class={styles.roundLabel}>{props.snapshot.roundLabel}</strong>
        <button type="button" class={styles.rangePill} aria-label="랭킹 기간 선택">
          <span>{props.snapshot.rangeLabel}</span>
          <IconChevronDown class={icon16} />
        </button>
        <p class={styles.countdown}>
          랭킹 종료까지 <strong class={styles.countdownStrong}>{props.snapshot.daysLeft}일</strong> 남았어요
        </p>
      </section>

      <div class={styles.tabRow}>
        <button
          type="button"
          class={cx(styles.tabButton, styles.tabState[props.tab === 'crew' ? 'active' : 'inactive'])}
          onClick={() => props.onTabChange('crew')}
        >
          크루원
        </button>
        <button
          type="button"
          class={cx(styles.tabButton, styles.tabState[props.tab === 'platform' ? 'active' : 'inactive'])}
          onClick={() => props.onTabChange('platform')}
        >
          플랫폼 팀
        </button>
      </div>

      <article class={styles.myRankCard}>
        <strong class={styles.myRankText}>내 랭킹 {props.snapshot.myRank}위</strong>
        <span class={styles.score}>
          <IconCarrot class={icon16} />
          {props.snapshot.myScore}
        </span>
      </article>

      <div class={styles.list}>
        <For each={entries()}>
          {(entry) => (
            <article class={styles.item}>
              <div class={styles.profile}>
                <span
                  class={cx(
                    styles.badge,
                    entry.rank === 2
                      ? styles.badgeTone.second
                      : entry.rank === 3
                        ? styles.badgeTone.third
                        : styles.badgeTone.default,
                  )}
                >
                  {entry.rank}
                </span>
                <strong class={styles.profileName}>{entry.name}</strong>
              </div>
              <div class={styles.score}>
                <IconCarrot class={icon16} />
                <span>{entry.score}</span>
              </div>
            </article>
          )}
        </For>
      </div>
    </section>
  );
}
