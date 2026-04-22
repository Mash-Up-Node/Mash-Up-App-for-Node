import { For, Show } from 'solid-js';
import type { WeeklyScheduleCard as WeeklyScheduleCardModel } from '../../app/types';
import { IconBook, IconCalendar, IconClock, IconFlowerMark, IconPin } from '../../shared/ui/icons';
import { cx } from '../../shared/utils/cx';
import { MascotHeroArt } from '../../shared/ui/illustrations';
import { SeminarAssetImage, seminarAssetPaths } from './seminarAssets';
import * as styles from './WeeklyScheduleCard.css';

type WeeklyScheduleCardProps = {
  schedule: WeeklyScheduleCardModel;
  onOpen: (scheduleId: string) => void;
};

export function WeeklyScheduleCard(props: WeeklyScheduleCardProps) {
  const badgeIcon = () =>
    props.schedule.badgeTone === 'violet' ? (
      <IconFlowerMark class={styles.badgeIcon} />
    ) : (
      <IconBook class={styles.badgeIcon} />
    );

  const renderPanel = () => {
    const panel = props.schedule.panel;

    switch (panel.kind) {
      case 'attendance':
        return (
          <div class={styles.attendancePanel}>
            <p class={styles.panelMessage}>{panel.message}</p>
            <div class={styles.stepList}>
              <For each={panel.steps}>
                {(step) => (
                  <div class={styles.stepRow}>
                    <span class={cx(styles.stepDot, styles.stepDotTone[step.tone])} aria-hidden="true" />
                    <div class={styles.stepCopy}>
                      <span class={styles.stepStage}>{step.stageLabel}</span>
                      <strong class={styles.stepStatus}>{step.statusLabel}</strong>
                    </div>
                    <span class={styles.stepTime}>{step.timeLabel}</span>
                  </div>
                )}
              </For>
            </div>
          </div>
        );
      case 'placeholder':
        return (
          <div class={styles.placeholderPanel}>
            <SeminarAssetImage
              src={
                panel.placeholder.variant === 'waiting'
                  ? seminarAssetPaths.weeklyWaiting
                  : seminarAssetPaths.weeklyPreparing
              }
              class={styles.placeholderImage}
              fallback={
                <div class={styles.placeholderFallback}>
                  <MascotHeroArt />
                </div>
              }
            />
            <div>
              <strong class={styles.placeholderTitle}>{panel.placeholder.title}</strong>
              <p class={styles.placeholderSubtitle}>{panel.placeholder.subtitle}</p>
            </div>
          </div>
        );
      case 'notice':
        return (
          <div class={styles.noticePanel}>
            <div class={styles.noticeDivider} />
            <h3 class={styles.noticeTitle}>{panel.title}</h3>
            <div class={styles.noticeEmptyState}>
              <SeminarAssetImage
                src={seminarAssetPaths.weeklyNoticeEmpty}
                class={styles.placeholderImage}
                fallback={
                  <div class={styles.placeholderFallback}>
                    <MascotHeroArt />
                  </div>
                }
              />
              <span class={styles.noticeEmptyLabel}>{panel.emptyLabel}</span>
            </div>
          </div>
        );
    }
  };

  return (
    <button
      type="button"
      class={cx(styles.cardButton, styles.cardTone[props.schedule.badgeTone])}
      onClick={() => props.onOpen(props.schedule.id)}
    >
      <span class={cx(styles.badge, styles.badgeTone[props.schedule.badgeTone])}>
        {badgeIcon()}
        <span>{props.schedule.badgeLabel}</span>
      </span>

      <h2 class={styles.title}>{props.schedule.title}</h2>

      <div class={styles.metaList}>
        <div class={styles.metaRow}>
          <IconCalendar class={styles.metaIcon} />
          <span>{props.schedule.dateLabel}</span>
        </div>
        <div class={styles.metaRow}>
          <IconClock class={styles.metaIcon} />
          <span>{props.schedule.timeLabel}</span>
        </div>
        <div class={styles.metaRow}>
          <IconPin class={styles.metaIcon} />
          <span>{props.schedule.locationLabel}</span>
        </div>
      </div>

      {renderPanel()}

      <Show when={props.schedule.ctaLabel}>
        <span class={styles.cta}>{props.schedule.ctaLabel}</span>
      </Show>
    </button>
  );
}
