import { For, Show } from 'solid-js';
import type { ScheduleGroup } from '../../app/types';
import { icon18 } from '../../shared/ui/icon-styles.css';
import { MascotHeroArt } from '../../shared/ui/illustrations';
import { IconClock, IconPin } from '../../shared/ui/icons';
import { cx } from '../../shared/utils/cx';
import { SeminarAssetImage, seminarAssetPaths } from './seminarAssets';
import * as styles from './ScheduleTimeline.css';

type ScheduleTimelineProps = {
  groups: ScheduleGroup[];
  onSelectSchedule: (scheduleId: string) => void;
};

export function ScheduleTimeline(props: ScheduleTimelineProps) {
  return (
    <div class={styles.root}>
      <Show
        when={props.groups.length > 0}
        fallback={
          <div class={styles.emptyState}>
            <SeminarAssetImage
              src={seminarAssetPaths.weeklyPreparing}
              class={styles.emptyArt}
              fallback={
                <div class={styles.emptyFallback}>
                  <MascotHeroArt />
                </div>
              }
            />
            <p class={styles.emptyText}>
              열심히 일정을 준비하고 있어요
              <br />
              조금만 기다려 주세요!
            </p>
          </div>
        }
      >
        <For each={props.groups}>
          {(group) => (
            <section
              class={cx(styles.monthSection, styles.monthSectionSpacing)}
            >
              <h2 class={styles.monthTitle}>{group.month}</h2>
              <div class={styles.list}>
                <For each={group.items}>
                  {(item) => (
                    <article class={styles.row}>
                      <div class={styles.date}>
                        <strong class={styles.day}>{item.day}</strong>
                        <span class={styles.weekday}>{item.weekday}</span>
                      </div>
                      <button
                        type="button"
                        class={cx(
                          styles.cardButton,
                          styles.cardTone[
                            item.highlighted ? 'highlighted' : 'default'
                          ],
                        )}
                        onClick={() => props.onSelectSchedule(item.id)}
                      >
                        <h3 class={styles.title}>{item.title}</h3>
                        <p class={styles.meta}>
                          <IconClock class={cx(styles.metaIcon, icon18)} />
                          <span>{item.time}</span>
                        </p>
                        <p class={styles.meta}>
                          <IconPin class={cx(styles.metaIcon, icon18)} />
                          <span>{item.location}</span>
                        </p>
                      </button>
                    </article>
                  )}
                </For>
              </div>
            </section>
          )}
        </For>
      </Show>
    </div>
  );
}
