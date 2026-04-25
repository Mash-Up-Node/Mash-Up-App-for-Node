import { Show, type Accessor } from 'solid-js';
import type {
  ScheduleGroup,
  ScheduleTab,
  WeeklyScheduleCard as WeeklyScheduleCardModel,
} from '../../app/types';
import { Button } from '../../shared/ui/button/Button';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { IconMenu } from '../../shared/ui/icons';
import { MascotHeroArt } from '../../shared/ui/illustrations';
import { cx } from '../../shared/utils/cx';
import { ScheduleTimeline } from './ScheduleTimeline';
import { SeminarAssetImage, seminarAssetPaths } from './seminarAssets';
import * as styles from './SeminarPage.css';
import { WeeklyScheduleCard } from './WeeklyScheduleCard';

type SeminarPageProps = {
  tab: ScheduleTab;
  daysUntilNextSeminar: number;
  weeklySchedule: WeeklyScheduleCardModel | null;
  scheduleGroups: ScheduleGroup[];
  onTabChange: (tab: ScheduleTab) => void;
  onOpenMore: () => void;
  onFeedMascot: () => void;
  onOpenScheduleDetail: (scheduleId: string) => void;
};

export function SeminarPage(props: SeminarPageProps) {
  return (
    <section class={styles.root}>
      <header class={styles.heroHeader}>
        <div class={styles.heroHeaderCopy}>
          <h1 class={styles.heroTitle}>
            다음 세미나 일정까지
            <br />
            <span class={styles.heroAccent}>
              {props.daysUntilNextSeminar}일
            </span>{' '}
            남았습니다!
          </h1>
        </div>

        <IconButton
          type="button"
          tone="plain"
          size="lg"
          onClick={props.onOpenMore}
          aria-label="메뉴 열기"
        >
          <IconMenu class={icon24} />
        </IconButton>
      </header>

      <div class={styles.tabRow}>
        <button
          type="button"
          class={cx(
            styles.tabButton,
            styles.tabButtonState[props.tab === 'week' ? 'active' : 'inactive'],
          )}
          onClick={() => props.onTabChange('week')}
        >
          이번 주 일정
        </button>
        <button
          type="button"
          class={cx(
            styles.tabButton,
            styles.tabButtonState[props.tab === 'all' ? 'active' : 'inactive'],
          )}
          onClick={() => props.onTabChange('all')}
        >
          전체 일정
        </button>
      </div>

      <Show
        when={props.tab === 'week'}
        fallback={
          <div class={styles.allPanel}>
            <ScheduleTimeline
              groups={props.scheduleGroups}
              onSelectSchedule={props.onOpenScheduleDetail}
            />
          </div>
        }
      >
        <section class={styles.weekPanel}>
          <Show
            when={props.weeklySchedule}
            fallback={
              <div class={styles.freeState}>
                <div class={styles.freeIllustrationFrame}>
                  <SeminarAssetImage
                    src={seminarAssetPaths.weeklyFree}
                    class={styles.freeIllustration}
                    fallback={
                      <div class={styles.freeIllustrationFallback}>
                        <MascotHeroArt />
                      </div>
                    }
                  />
                </div>

                <h2 class={styles.freeTitle}>이번주는 자유다..!</h2>

                <div class={styles.freeButtonWrap}>
                  <Button
                    type="button"
                    tone="gradient"
                    size="hero"
                    onClick={props.onFeedMascot}
                  >
                    매숑이 밥주러 가기
                  </Button>
                </div>
              </div>
            }
          >
            {(schedule: Accessor<WeeklyScheduleCardModel>) => (
              <WeeklyScheduleCard
                schedule={schedule()}
                onOpen={props.onOpenScheduleDetail}
              />
            )}
          </Show>
        </section>
      </Show>
    </section>
  );
}
