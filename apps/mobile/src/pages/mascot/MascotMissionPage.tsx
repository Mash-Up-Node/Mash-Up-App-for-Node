import {
  For,
  Show,
  createEffect,
  createSignal,
  onCleanup,
  onMount,
} from 'solid-js';
import type {
  MascotMission,
  MascotMissionGroup,
  MascotMissionRewardPopup,
  MascotSnapshot,
  MascotSurpriseMission,
} from '../../app/types';
import attendanceIcon from '../../shared/ui/assets/icon/attendance.svg';
import missionConfirmIcon from '../../shared/ui/assets/icon/mission_confirm.svg';
import popcornIcon from '../../shared/ui/assets/icon/popcorn.svg';
import { Button } from '../../shared/ui/button/Button';
import { icon24, icon30 } from '../../shared/ui/icon-styles.css';
import {
  IconArrowLeft,
  IconCarrot,
  IconCheckCircle,
  IconFire,
  IconTarget,
} from '../../shared/ui/icons';
import { cx } from '../../shared/utils/cx';
import { SurpriseMissionArt } from './MascotArt';
import * as styles from './MascotMissionPage.css';

type MascotMissionPageProps = {
  snapshot: MascotSnapshot;
  surpriseMission: MascotSurpriseMission | null;
  groups: MascotMissionGroup[];
  rewardPopup: MascotMissionRewardPopup | null;
  onBack: () => void;
  onOpenCarrot: () => void;
  onOpenPolicy: () => void;
  onSelectMission: (missionId: string) => void;
  onCloseRewardPopup: () => void;
  onConfirmRewardPopup: () => void;
};

const missionIconByKey = {
  attendance: IconCheckCircle,
  fire: IconFire,
  carrot: IconCarrot,
  popcorn: IconCheckCircle,
  target: IconTarget,
  surprise: IconCheckCircle,
} as const;

const missionAssetByKey: Partial<Record<MascotMission['icon'], string>> = {
  attendance: attendanceIcon,
  popcorn: popcornIcon,
};

export function MascotMissionPage(props: MascotMissionPageProps) {
  let headerRef: HTMLElement | undefined;
  let sheetRef: HTMLElement | undefined;
  const [isSheetPinned, setIsSheetPinned] = createSignal(false);

  createEffect(() => {
    if (!props.rewardPopup) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousOverscrollBehavior = document.body.style.overscrollBehavior;

    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';

    const preventScroll = (event: TouchEvent) => {
      event.preventDefault();
    };

    window.addEventListener('touchmove', preventScroll, { passive: false });

    onCleanup(() => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior = previousOverscrollBehavior;
      window.removeEventListener('touchmove', preventScroll);
    });
  });

  onMount(() => {
    const updateSheetPinState = () => {
      const headerBottom = headerRef?.getBoundingClientRect().bottom ?? 0;
      const sheetTop = sheetRef?.getBoundingClientRect().top ?? Infinity;

      setIsSheetPinned(sheetTop <= headerBottom + 1);
    };
    const handleWheel = (event: WheelEvent) => {
      if (props.rewardPopup) {
        event.preventDefault();
        return;
      }

      if (!isSheetPinned() || !sheetRef) {
        return;
      }

      const maxScrollTop = sheetRef.scrollHeight - sheetRef.clientHeight;
      const isScrollingDown = event.deltaY > 0;
      const isScrollingUp = event.deltaY < 0;
      const canScrollSheetDown = sheetRef.scrollTop < maxScrollTop;
      const canScrollSheetUp = sheetRef.scrollTop > 0;

      if (isScrollingDown && canScrollSheetDown) {
        event.preventDefault();
        sheetRef.scrollTop = Math.min(
          maxScrollTop,
          sheetRef.scrollTop + event.deltaY,
        );
        return;
      }

      if (isScrollingUp && canScrollSheetUp) {
        event.preventDefault();
        sheetRef.scrollTop = Math.max(0, sheetRef.scrollTop + event.deltaY);
        return;
      }

      if (isScrollingUp) {
        event.preventDefault();
        window.scrollBy({ top: event.deltaY, behavior: 'auto' });
        return;
      }

      if (isScrollingDown) {
        event.preventDefault();
      }
    };

    updateSheetPinState();
    window.addEventListener('scroll', updateSheetPinState, { passive: true });
    window.addEventListener('resize', updateSheetPinState);
    window.addEventListener('wheel', handleWheel, { passive: false });

    onCleanup(() => {
      window.removeEventListener('scroll', updateSheetPinState);
      window.removeEventListener('resize', updateSheetPinState);
      window.removeEventListener('wheel', handleWheel);
    });
  });

  return (
    <section class={styles.root}>
      <header ref={headerRef} class={styles.heroHeader}>
        <button
          type="button"
          class={styles.headerBackButton}
          onClick={props.onBack}
          aria-label="매숑이 홈으로 돌아가기"
        >
          <IconArrowLeft class={icon24} />
        </button>
        <strong class={styles.heroHeaderTitle}>미션</strong>
        {/* <button
          type="button"
          class={styles.carrotButton}
          onClick={props.onOpenCarrot}
          aria-label="당근 흔들기 화면으로 이동"
        >
          <IconCarrot class={styles.carrotIcon} />
        </button> */}
      </header>

      <section class={styles.hero}>
        <div class={styles.heroBody}>
          <div class={styles.heroCopy}>
            <h1 class={styles.heroTitle}>
              튀길 수 있는 팝콘이
              <br />
              {props.snapshot.missionPopcornCount}알 있어요!
            </h1>
            <p class={styles.heroText}>미션을 달성하고 팝콘을 모아보세요!</p>
          </div>

          <div class={styles.heroIllustration}>
            <img
              src={popcornIcon}
              class={styles.heroPopcornIcon}
              alt=""
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      <section
        ref={sheetRef}
        class={cx(styles.sheet, isSheetPinned() && styles.sheetPinned)}
      >
        <Show when={props.surpriseMission}>
          {(mission) => (
            <button
              type="button"
              class={styles.surpriseCard}
              onClick={() => props.onSelectMission(mission().id)}
              aria-label={`${mission().title} 보상 보기`}
            >
              <span class={styles.surpriseTimer}>{mission().timerLabel}</span>
              <span class={styles.surpriseIcon}>
                <SurpriseMissionArt />
              </span>
              <span class={styles.surpriseCopy}>
                <strong class={styles.surpriseTitle}>{mission().title}</strong>
                <span class={styles.rewardLabel}>
                  팝콘 {mission().rewardCount}알
                </span>
              </span>
            </button>
          )}
        </Show>

        <For each={props.groups}>
          {(group) => (
            <section class={styles.group}>
              <div>
                <h2 class={styles.groupTitle}>{group.title}</h2>
                <Show when={group.subtitle}>
                  <p class={styles.groupSubtitle}>{group.subtitle}</p>
                </Show>
              </div>

              <div class={styles.cardList}>
                <For each={group.missions}>
                  {(mission) => {
                    const isClaimable = mission.state === 'claimable';
                    const isCompleted = mission.state === 'completed';

                    return (
                      <button
                        type="button"
                        class={cx(
                          styles.card,
                          isClaimable && styles.cardClaimable,
                          isCompleted && styles.cardCompleted,
                        )}
                        disabled={!isClaimable}
                        onClick={() => props.onSelectMission(mission.id)}
                        aria-label={
                          isClaimable
                            ? `${mission.title} 보상 받기`
                            : `${mission.title} 미션`
                        }
                      >
                        <span
                          class={cx(
                            styles.cardIcon,
                            styles.cardIconTone[mission.icon],
                            isClaimable && styles.cardIconClaimable,
                            isCompleted && styles.cardIconCompleted,
                          )}
                        >
                          <Show
                            when={isClaimable || isCompleted}
                            fallback={<MissionCardIcon icon={mission.icon} />}
                          >
                            <img
                              src={attendanceIcon}
                              class={styles.cardAssetIcon}
                              alt=""
                              aria-hidden="true"
                            />
                          </Show>
                        </span>

                        <div class={styles.cardCopy}>
                          <strong class={styles.cardTitle}>
                            {mission.title}
                          </strong>
                          <span class={styles.rewardLabel}>
                            팝콘 {mission.rewardCount}알
                          </span>
                          <Show
                            when={isCompleted}
                            fallback={<ProgressBlock mission={mission} />}
                          >
                            <span class={styles.completeLabel}>
                              {mission.completeLabel ?? '완료'}
                            </span>
                          </Show>
                        </div>
                      </button>
                    );
                  }}
                </For>
              </div>
            </section>
          )}
        </For>
      </section>

      <Show when={props.rewardPopup}>
        {(popup) => (
          <>
            <div
              class={styles.popupScrim}
              aria-hidden="true"
              onClick={props.onCloseRewardPopup}
            />
            <section class={styles.popup} aria-label="미션 보상 팝업">
              <img
                src={missionConfirmIcon}
                class={styles.popupArt}
                alt=""
                aria-hidden="true"
              />
              <h2 class={styles.popupTitle}>{popup().title}</h2>
              <p class={styles.popupDescription}>{popup().description}</p>
              <Button
                type="button"
                tone="gradient"
                size="md"
                fullWidth={false}
                class={styles.popupButton}
                onClick={props.onConfirmRewardPopup}
              >
                확인
              </Button>
            </section>
          </>
        )}
      </Show>
    </section>
  );
}

function MissionCardIcon(props: { icon: MascotMission['icon'] }) {
  const asset = missionAssetByKey[props.icon];

  if (asset) {
    return (
      <img
        src={asset}
        class={styles.cardAssetIcon}
        alt=""
        aria-hidden="true"
      />
    );
  }

  const Icon = missionIconByKey[props.icon] ?? IconCheckCircle;

  return <Icon class={icon30} />;
}

function ProgressBlock(props: { mission: MascotMission }) {
  return (
    <div class={styles.progressBlock}>
      <div class={styles.track}>
        <div
          class={styles.fill}
          style={{ width: `${Math.round(props.mission.progress * 100)}%` }}
        />
      </div>
    </div>
  );
}
