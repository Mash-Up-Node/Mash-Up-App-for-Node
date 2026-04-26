import { For, Show, createMemo, createSignal, onCleanup } from 'solid-js';
import type {
  CarrotRankingEntry,
  CarrotRankingSnapshot,
  CarrotTab,
} from '../../app/types';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon16, icon18, icon26 } from '../../shared/ui/icon-styles.css';
import { IconArrowLeft, IconCarrot } from '../../shared/ui/icons';
import * as layout from '../../shared/ui/layout/PageLayout.css';
import { CarrotHeroArt } from '../../shared/ui/illustrations';
import { cx } from '../../shared/utils/cx';
import { CarrotGuideArt } from './carrotAssets';
import * as styles from './CarrotPage.css';

type CarrotPageProps = {
  snapshot: CarrotRankingSnapshot;
  tab: CarrotTab;
  onBack: () => void;
  onTabChange: (tab: CarrotTab) => void;
  onShake?: () => void;
  isFeverActive?: boolean;
  feverCountdown?: number | null;
  isShakeSubmitting?: boolean;
};

type RankedRow =
  | {
      kind: 'entry';
      rank: number;
      name: string;
      score: number;
    }
  | {
      kind: 'placeholder';
      rank: number;
      label: string;
    };

const CREW_QUOTES = [
  '외로운 당근',
  '오늘은 일하기 싫은 날',
  '적게 일하고 많이 벌게 해주세요',
  '힘이 들 땐 당근을 흔들자..',
];
const PLATFORM_QUOTES = [
  '당근 흔들 흔들',
  '외로운 당근',
  '오늘은 일하기 싫은 날',
  '월 뽀',
];

const CARROT_PARTICLES = [
  { left: '4%', top: '9%', rotate: '-26deg', scale: 0.38, delay: '0s' },
  { left: '21%', top: '15%', rotate: '18deg', scale: 0.42, delay: '0.1s' },
  { left: '57%', top: '-1%', rotate: '12deg', scale: 0.34, delay: '0.22s' },
  { left: '75%', top: '8%', rotate: '-22deg', scale: 0.44, delay: '0.16s' },
  { left: '84%', top: '20%', rotate: '20deg', scale: 0.36, delay: '0.3s' },
  { left: '8%', top: '42%', rotate: '-18deg', scale: 0.39, delay: '0.08s' },
  { left: '31%', top: '57%', rotate: '15deg', scale: 0.32, delay: '0.18s' },
  { left: '64%', top: '54%', rotate: '-22deg', scale: 0.4, delay: '0.26s' },
  { left: '89%', top: '63%', rotate: '13deg', scale: 0.34, delay: '0.14s' },
];
const FEVER_PARTICLES = [
  { left: '8%', top: '12%', rotate: '-28deg', scale: 0.48, delay: '0s' },
  { left: '28%', top: '4%', rotate: '18deg', scale: 0.36, delay: '0.12s' },
  { left: '68%', top: '16%', rotate: '-18deg', scale: 0.42, delay: '0.24s' },
  { left: '80%', top: '48%', rotate: '22deg', scale: 0.4, delay: '0.08s' },
  { left: '16%', top: '70%', rotate: '-14deg', scale: 0.34, delay: '0.18s' },
];

function formatScore(score: number) {
  return score.toLocaleString('ko-KR');
}

function createRows(
  entries: CarrotRankingEntry[],
  totalCount: number,
): RankedRow[] {
  return Array.from({ length: totalCount }, (_, index) => {
    const rank = index + 1;
    const entry = entries.find((item) => item.rank === rank);

    if (entry) {
      return {
        kind: 'entry',
        rank,
        name: entry.name,
        score: entry.score,
      };
    }

    return {
      kind: 'placeholder',
      rank,
      label: `아직 ${rank}위가 없어요`,
    };
  });
}

export function CarrotPage(props: CarrotPageProps) {
  const [helpOpen, setHelpOpen] = createSignal(false);
  const [showerActive, setShowerActive] = createSignal(false);
  const [quoteIndex, setQuoteIndex] = createSignal(0);
  let rootRef: HTMLElement | undefined;
  let touchStartX = 0;
  let touchStartY = 0;
  let showerTimer: number | undefined;

  const entries = createMemo(() =>
    props.tab === 'crew' ? props.snapshot.crew : props.snapshot.platform,
  );
  const quotePool = createMemo(() =>
    props.tab === 'crew' ? CREW_QUOTES : PLATFORM_QUOTES,
  );
  const quote = createMemo(
    () =>
      quotePool()[quoteIndex() % quotePool().length] ?? props.snapshot.motto,
  );
  const rowCount = createMemo(() => {
    if (props.tab === 'crew') {
      return Math.max(entries().length, 11);
    }

    return Math.max(entries().length, 6);
  });
  const rows = createMemo(() => createRows(entries(), rowCount()));
  const topRows = createMemo(() => rows().slice(0, 3));
  const otherRows = createMemo(() => rows().slice(3));
  const isEmpty = createMemo(() => entries().length === 0);
  const myRankLabel = createMemo(() =>
    props.tab === 'crew' ? '내 랭킹' : '내 팀 랭킹',
  );
  const myRankValue = createMemo(() =>
    props.tab === 'crew'
      ? props.snapshot.myRank
      : props.snapshot.myPlatformRank,
  );
  const myScoreValue = createMemo(() =>
    props.tab === 'crew'
      ? props.snapshot.myScore
      : props.snapshot.myPlatformScore,
  );
  const showMyRankCard = createMemo(
    () => myRankValue() != null && myScoreValue() != null,
  );
  const ctaLabel = createMemo(() => {
    if (props.isFeverActive) {
      return '피버 당근 흔들기';
    }

    if (props.isShakeSubmitting) {
      return '점수 반영 중...';
    }

    return '당근 더 흔들기';
  });

  // const scrollToTop = () => {
  //   rootRef?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  //   const scroller = document.scrollingElement ?? document.documentElement;
  //   scroller.scrollTo({ top: 0, behavior: 'smooth' });
  // };

  const triggerCarrotShower = () => {
    if (showerTimer) {
      window.clearTimeout(showerTimer);
    }

    // scrollToTop();
    setShowerActive(true);
    setQuoteIndex((current) => current + 1);
    void props.onShake?.();
    showerTimer = window.setTimeout(() => setShowerActive(false), 1400);
  };

  const handleTouchStart = (event: TouchEvent) => {
    const touch = event.changedTouches[0];

    if (!touch) {
      return;
    }

    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  };

  const handleTouchEnd = (event: TouchEvent) => {
    const touch = event.changedTouches[0];

    if (!touch) {
      return;
    }

    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0 && props.tab === 'crew') {
      props.onTabChange('platform');
      return;
    }

    if (deltaX > 0 && props.tab === 'platform') {
      props.onTabChange('crew');
    }
  };

  onCleanup(() => {
    if (showerTimer) {
      window.clearTimeout(showerTimer);
    }
  });

  return (
    <section ref={rootRef} class={styles.root}>
      <Show when={showerActive()}>
        <div class={styles.carrotRainLayer} aria-hidden="true">
          <For each={CARROT_PARTICLES}>
            {(particle) => (
              <div
                class={styles.carrotParticle}
                style={`left:${particle.left};top:${particle.top};transform:rotate(${particle.rotate}) scale(${particle.scale});animation-delay:${particle.delay};`}
              >
                <CarrotHeroArt />
              </div>
            )}
          </For>
        </div>
      </Show>

      <Show when={props.isFeverActive}>
        <div class={styles.feverLayer} aria-live="polite">
          <For each={FEVER_PARTICLES}>
            {(particle) => (
              <div
                class={styles.feverParticle}
                style={`left:${particle.left};top:${particle.top};transform:rotate(${particle.rotate}) scale(${particle.scale});animation-delay:${particle.delay};`}
              >
                <CarrotHeroArt />
              </div>
            )}
          </For>
          <div class={styles.feverCopy}>
            <strong class={styles.feverTitle}>Fever Time</strong>
            <span class={styles.feverCountdown}>
              {props.feverCountdown ?? 3}
            </span>
          </div>
        </div>
      </Show>

      <header
        class={cx(
          layout.subPageHeader,
          layout.centeredSubPageHeader,
          styles.header,
        )}
      >
        <IconButton
          type="button"
          tone="plain"
          size="md"
          onClick={props.onBack}
          aria-label="이전 화면으로 돌아가기"
        >
          <IconArrowLeft class={icon26} />
        </IconButton>
        <strong class={layout.subPageTitle}>당근 흔들기</strong>
        {/* <IconButton
          type="button"
          tone="question"
          size="md"
          onClick={() => setHelpOpen(true)}
          aria-label="도움말 보기"
        >
          <IconQuestion class={icon24} />
        </IconButton> */}
        <span class={layout.subPageSpacer} aria-hidden="true" />
      </header>

      <section class={styles.heroSection}>
        <div class={styles.heroStage}>
          <div class={styles.heroArtFrame}>
            <CarrotHeroArt />
          </div>
        </div>

        <p class={styles.motto}>{quote()}</p>
      </section>

      <section
        class={styles.rankingSection}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <h2 class={styles.sectionTitle}>랭킹</h2>
        <div class={styles.tabRow}>
          <button
            type="button"
            class={cx(
              styles.tabButton,
              props.tab === 'crew' && styles.tabActive,
            )}
            onClick={() => props.onTabChange('crew')}
          >
            크루원
          </button>
          <button
            type="button"
            class={cx(
              styles.tabButton,
              props.tab === 'platform' && styles.tabActive,
            )}
            onClick={() => props.onTabChange('platform')}
          >
            플랫폼 팀
          </button>
        </div>

        <Show
          when={!isEmpty()}
          fallback={
            <div class={styles.emptyPanel}>
              <p class={styles.emptyCopy}>
                {props.tab === 'crew'
                  ? '아직 아무도 당근을 흔들지 않았어요\n바로 당근을 흔들어서 랭킹 안에 들어보세요!'
                  : '아직 어느 팀에서도 당근을 흔들지 않았어요\n바로 당근을 흔들어서 우리 팀 랭킹에 올려보세요!'}
              </p>
            </div>
          }
        >
          <Show when={showMyRankCard()}>
            <article class={styles.myRankCard}>
              <strong class={styles.myRankText}>
                {myRankLabel()}{' '}
                <span class={styles.myRankAccent}>{myRankValue()}위</span>
              </strong>
              <span class={styles.score}>
                <IconCarrot class={icon18} />
                {formatScore(myScoreValue() ?? 0)}
              </span>
            </article>
          </Show>

          <div class={styles.rankList}>
            <For each={topRows()}>
              {(row) => (
                <article class={styles.item}>
                  <div class={styles.profile}>
                    <span
                      class={cx(
                        styles.badge,
                        row.rank === 1
                          ? styles.badgeTone.first
                          : row.rank === 2
                            ? styles.badgeTone.second
                            : styles.badgeTone.third,
                      )}
                    >
                      {row.rank}
                    </span>
                    <strong
                      class={cx(
                        styles.profileName,
                        row.kind === 'placeholder' && styles.placeholderName,
                        row.kind === 'entry' &&
                          row.rank === 1 &&
                          styles.nameTone.first,
                        row.kind === 'entry' &&
                          row.rank === 2 &&
                          styles.nameTone.second,
                        row.kind === 'entry' &&
                          row.rank === 3 &&
                          styles.nameTone.third,
                      )}
                    >
                      {row.kind === 'entry' ? row.name : row.label}
                    </strong>
                  </div>
                  <Show when={row.kind === 'entry'}>
                    <span class={styles.score}>
                      <IconCarrot class={icon16} />
                      {row.kind === 'entry' ? formatScore(row.score) : null}
                    </span>
                  </Show>
                </article>
              )}
            </For>

            <div class={styles.rankDivider} aria-hidden="true" />

            <For each={otherRows()}>
              {(row) => (
                <article class={styles.item}>
                  <div class={styles.profile}>
                    <span class={styles.rankNumber}>{row.rank}</span>
                    <strong
                      class={cx(
                        styles.profileName,
                        row.kind === 'placeholder' && styles.placeholderName,
                      )}
                    >
                      {row.kind === 'entry' ? row.name : row.label}
                    </strong>
                  </div>
                  <Show when={row.kind === 'entry'}>
                    <span class={styles.score}>
                      <IconCarrot class={icon16} />
                      {row.kind === 'entry' ? formatScore(row.score) : null}
                    </span>
                  </Show>
                </article>
              )}
            </For>
          </div>

          <p class={styles.listCaption}>
            당근을 더 흔들어서 랭킹 안에 들어보세요
          </p>

          <button
            type="button"
            class={styles.ctaButton}
            onClick={triggerCarrotShower}
          >
            {ctaLabel()}
          </button>
        </Show>
      </section>

      <Show when={helpOpen()}>
        <div
          class={styles.helpOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="carrot-help-title"
        >
          <div class={styles.helpBackdrop} onClick={() => setHelpOpen(false)} />
          <div class={styles.helpContent}>
            <CarrotGuideArt />
            <div class={styles.helpCopy}>
              <h2 id="carrot-help-title" class={styles.helpTitle}>
                핸드폰을 쥐고 흔들면
              </h2>
              <p class={styles.helpDescription}>
                당근이 흔들어지면서 숫자가 올라갑니다
              </p>
            </div>
            <button
              type="button"
              class={styles.helpButton}
              onClick={() => setHelpOpen(false)}
            >
              확인
            </button>
          </div>
        </div>
      </Show>
    </section>
  );
}
