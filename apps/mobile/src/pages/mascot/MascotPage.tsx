import { For, Show, createMemo } from 'solid-js';
import type { MascotSnapshot } from '../../app/types';
import attendanceIcon from '../../shared/ui/assets/icon/attendance.svg';
import interiorIcon from '../../shared/ui/assets/icon/interior.svg';
import popcornIcon from '../../shared/ui/assets/icon/popcorn.svg';
import { IconArrowLeft } from '../../shared/ui/icons';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { cx } from '../../shared/utils/cx';
import * as styles from './MascotPage.css';

type MascotPageProps = {
  snapshot: MascotSnapshot;
  attendanceOpen: boolean;
  onBack: () => void;
  onOpenAttendance: () => void;
  onConfirmAttendance: () => void;
  onCloseAttendance: () => void;
  onOpenMission: () => void;
  onFeed: () => void;
  onTapMascot: () => void;
};

export function MascotPage(props: MascotPageProps) {
  const nextRewardIndex = createMemo(() =>
    props.snapshot.visitRewards.findIndex((reward) => !reward.done),
  );
  const isMaxLevel = createMemo(
    () => props.snapshot.level >= props.snapshot.maxLevel,
  );

  return (
    <section class={styles.root}>
      <header class={styles.topBar}>
        <button
          type="button"
          class={styles.topIconButton}
          onClick={props.onBack}
          aria-label="이전 화면으로 돌아가기"
        >
          <IconArrowLeft class={icon24} />
        </button>

        {/* <button
          type="button"
          class={styles.bookButton}
          onClick={props.onOpenMission}
          aria-label="미션 화면으로 이동"
        >
          <IconBook class={styles.bookIcon} />
        </button> */}
      </header>

      <h1 class={styles.title}>
        매숑이가 성장한지{' '}
        <span class={styles.titleAccent}>{props.snapshot.score}</span>일째
      </h1>

      <div class={styles.shortcutRow}>
        <button
          type="button"
          class={styles.shortcutButton}
          onClick={props.onOpenAttendance}
          aria-label="출석 팝업 열기"
        >
          <span class={styles.shortcutCard}>
            <img
              src={attendanceIcon}
              class={styles.shortcutAssetIcon}
              alt=""
              aria-hidden="true"
            />
          </span>
          <span class={styles.shortcutLabel}>출석</span>
        </button>

        <button
          type="button"
          class={styles.shortcutButton}
          onClick={props.onOpenMission}
          aria-label="미션 화면으로 이동"
        >
          <span class={styles.shortcutCard}>
            <img
              src={popcornIcon}
              class={styles.shortcutAssetIcon}
              alt=""
              aria-hidden="true"
            />
          </span>
          <span class={styles.shortcutLabel}>미션</span>
        </button>
      </div>

      <div
        class={styles.stage}
        onClick={props.onTapMascot}
        role="button"
        tabIndex={0}
        aria-label="매숑이 터치하기"
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            props.onTapMascot();
          }
        }}
      >
        <img
          src={interiorIcon}
          class={styles.sceneArt}
          alt=""
          aria-hidden="true"
        />
        <span class={styles.speechBubble}>{props.snapshot.speech}</span>
      </div>

      <span class={styles.platformPill}>{props.snapshot.platformLabel}</span>

      <article class={styles.statusCard}>
        <div class={styles.statusHead}>
          <div class={styles.levelRow}>
            <span class={styles.levelBadge}>Lv.{props.snapshot.level}</span>
            <strong class={styles.levelLabel}>
              {props.snapshot.levelLabel}
            </strong>
          </div>
          <span class={styles.pointsLeft}>
            {isMaxLevel()
              ? '최고 레벨에 도달!'
              : `${props.snapshot.pointsLeft}점 남음`}
          </span>
        </div>

        <div class={styles.progressTrack}>
          <div
            class={styles.progressFill}
            style={{ width: `${Math.round(props.snapshot.progress * 100)}%` }}
          />
        </div>

        <button
          type="button"
          class={cx(
            styles.feedButton,
            props.snapshot.popcornOwned <= 0 && styles.feedButtonEmpty,
          )}
          onClick={props.onFeed}
        >
          <span class={styles.feedTitle}>팝콘 먹이기</span>
          <small class={styles.feedMeta}>
            {props.snapshot.popcornOwned}개 보유
          </small>
        </button>
      </article>

      <Show when={props.attendanceOpen}>
        <div
          class={styles.sheetScrim}
          onClick={props.onCloseAttendance}
          aria-hidden="true"
        />
        <section class={styles.sheet} aria-label="출석 팝업">
          <div class={styles.sheetHandle} />
          <h2 class={styles.sheetTitle}>
            하루에 4번 매숑이를 만나러 와주세요!
          </h2>
          <p class={styles.sheetCopy}>30분마다 팝콘 1개를 받을 수 있어요!</p>

          <div class={styles.rewardGrid}>
            <For each={props.snapshot.visitRewards}>
              {(reward, index) => (
                <div
                  class={cx(
                    styles.rewardCard,
                    reward.done && styles.rewardDone,
                    index() === nextRewardIndex() && styles.rewardActive,
                  )}
                >
                  <span
                    class={cx(
                      styles.rewardIcon,
                      reward.kind === 'popcorn' && styles.rewardIconPopcorn,
                    )}
                  >
                    <Show
                      when={reward.kind === 'attendance'}
                      fallback={
                        <img
                          src={popcornIcon}
                          class={styles.rewardGlyph}
                          alt=""
                          aria-hidden="true"
                        />
                      }
                    >
                      <img
                        src={attendanceIcon}
                        class={styles.rewardGlyph}
                        alt=""
                        aria-hidden="true"
                      />
                    </Show>
                  </span>
                  <strong class={styles.rewardLabel}>{reward.label}</strong>
                </div>
              )}
            </For>
          </div>

          <button
            type="button"
            class={styles.sheetConfirmButton}
            onClick={props.onConfirmAttendance}
          >
            확인
          </button>
        </section>
      </Show>
    </section>
  );
}
