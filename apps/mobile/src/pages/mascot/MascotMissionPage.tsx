import { For } from 'solid-js';
import type { MascotMissionGroup } from '../../app/types';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon24, icon30 } from '../../shared/ui/icon-styles.css';
import {
  IconArrowLeft,
  IconCarrot,
  IconCheckCircle,
  IconFire,
  IconPopcorn,
} from '../../shared/ui/icons';
import { MissionPopcornArt } from '../../shared/ui/illustrations';
import { cx } from '../../shared/utils/cx';
import * as styles from './MascotMissionPage.css';

type MascotMissionPageProps = {
  groups: MascotMissionGroup[];
  onBack: () => void;
};

const missionIconByKey = {
  attendance: IconCheckCircle,
  fire: IconFire,
  carrot: IconCarrot,
  popcorn: IconPopcorn,
} as const;

export function MascotMissionPage(props: MascotMissionPageProps) {
  return (
    <section class={styles.root}>
      <section class={styles.hero}>
        <header class={styles.heroHeader}>
          <IconButton type="button" tone="inverted" size="md" onClick={props.onBack} aria-label="이전 화면으로 돌아가기">
            <IconArrowLeft class={icon24} />
          </IconButton>
          <strong class={styles.heroHeaderTitle}>미션</strong>
          <span class={styles.heroDeco}>🥕</span>
        </header>

        <div class={styles.heroCopy}>
          <h1 class={styles.heroTitle}>튀길 수 있는 팝콘이 79알 있어요!</h1>
          <p class={styles.heroText}>미션을 달성하고 팝콘을 모아보세요!</p>
        </div>

        <div class={styles.popcornWrap}>
          <MissionPopcornArt />
        </div>
      </section>

      <section class={styles.sheet}>
        <For each={props.groups}>
          {(group) => (
            <section class={styles.group}>
              <div>
                <h2 class={styles.groupTitle}>{group.title}</h2>
                {group.subtitle ? <p class={styles.groupSubtitle}>{group.subtitle}</p> : null}
              </div>

              <div class={styles.cardList}>
                <For each={group.missions}>
                  {(mission) => {
                    const Icon = missionIconByKey[mission.icon];

                    return (
                      <article class={styles.card}>
                        <span class={cx(styles.icon, styles.iconTone[mission.icon])}>
                          <Icon class={icon30} />
                        </span>

                        <div class={styles.copy}>
                          <strong class={styles.cardTitle}>{mission.title}</strong>
                          <span class={styles.reward}>{mission.rewardLabel}</span>
                          <div class={styles.track}>
                            <div
                              class={styles.fill}
                              style={{ width: `${Math.round(mission.progress * 100)}%` }}
                            />
                          </div>
                        </div>
                      </article>
                    );
                  }}
                </For>
              </div>
            </section>
          )}
        </For>
      </section>
    </section>
  );
}
