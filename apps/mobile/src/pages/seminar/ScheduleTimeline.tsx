import { For } from 'solid-js';
import { scheduleGroups } from '../../shared/mocks/demo-data';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { IconClock, IconPin } from '../../shared/ui/icons';
import { cx } from '../../shared/utils/cx';
import * as styles from './ScheduleTimeline.css';

type ScheduleTimelineProps = {
  onSelectSchedule: (scheduleId: string) => void;
};

export function ScheduleTimeline(props: ScheduleTimelineProps) {
  return (
    <div class={styles.root}>
      <For each={scheduleGroups}>
        {(group) => (
          <section class={cx(styles.monthSection, styles.monthSectionSpacing)}>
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
                      class={styles.cardButton}
                      onClick={() => props.onSelectSchedule(item.id)}
                    >
                      <h3 class={styles.title}>{item.title}</h3>
                      <p class={styles.meta}>
                        <IconClock class={cx(styles.metaIcon, icon24)} />
                        <span>{item.time}</span>
                      </p>
                      <p class={styles.meta}>
                        <IconPin class={cx(styles.metaIcon, icon24)} />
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
    </div>
  );
}
