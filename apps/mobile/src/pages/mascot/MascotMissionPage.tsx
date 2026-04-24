import { For, Show } from 'solid-js';
import type {
  MascotMission,
  MascotMissionGroup,
  MascotMissionRewardPopup,
  MascotSnapshot,
  MascotSurpriseMission,
} from '../../app/types';
import { Button } from '../../shared/ui/button/Button';
import { icon24, icon30 } from '../../shared/ui/icon-styles.css';
import {
  IconArrowLeft,
  IconCarrot,
  IconCheckCircle,
  IconFire,
  IconPopcorn,
  IconTarget,
} from '../../shared/ui/icons';
import { cx } from '../../shared/utils/cx';
import { MascotRewardArt, SurpriseMissionArt } from './MascotArt';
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
  popcorn: IconPopcorn,
  target: IconTarget,
} as const;

export function MascotMissionPage(props: MascotMissionPageProps) {
  return (
    <section class={styles.root}>
      <section class={styles.hero}>
        <header class={styles.heroHeader}>
          <button
            type="button"
            class={styles.headerBackButton}
            onClick={props.onBack}
            aria-label="매숑이 홈으로 돌아가기"
          >
            <IconArrowLeft class={icon24} />
          </button>
          <strong class={styles.heroHeaderTitle}>미션</strong>
          <button
            type="button"
            class={styles.carrotButton}
            onClick={props.onOpenCarrot}
            aria-label="당근 흔들기 화면으로 이동"
          >
            <IconCarrot class={styles.carrotIcon} />
          </button>
        </header>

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
            <IconPopcorn class={styles.heroPopcornIcon} />
          </div>
        </div>
      </section>

      <section class={styles.sheet}>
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
                <span class={styles.rewardLabel}>팝콘 {mission().rewardCount}알</span>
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
                    const Icon =
                      mission.icon in missionIconByKey
                        ? missionIconByKey[mission.icon as keyof typeof missionIconByKey]
                        : IconCheckCircle;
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
                          <Show when={isClaimable || isCompleted} fallback={<Icon class={icon30} />}>
                            <IconCheckCircle class={icon30} />
                          </Show>
                        </span>

                        <div class={styles.cardCopy}>
                          <strong class={styles.cardTitle}>{mission.title}</strong>
                          <span class={styles.rewardLabel}>팝콘 {mission.rewardCount}알</span>
                          <Show when={isCompleted} fallback={<ProgressBlock mission={mission} />}>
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
              <MascotRewardArt variant={popup().art} class={styles.popupArt} />
              <h2 class={styles.popupTitle}>{popup().title}</h2>
              <p class={styles.popupDescription}>{popup().description}</p>
              <Button
                type="button"
                tone="gradient"
                size="hero"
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
