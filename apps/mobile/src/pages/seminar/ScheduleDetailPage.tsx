import { For, Show } from 'solid-js';
import type { ScheduleDetail } from '../../app/types';
import { Button } from '../../shared/ui/button/Button';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon16, icon24 } from '../../shared/ui/icon-styles.css';
import { IconArrowLeft, IconCalendar, IconClock, IconCopy, IconPin } from '../../shared/ui/icons';
import * as layout from '../../shared/ui/layout/PageLayout.css';
import { ScheduleMapArt } from '../../shared/ui/illustrations';
import { cx } from '../../shared/utils/cx';
import { SeminarAssetImage, seminarAssetPaths } from './seminarAssets';
import * as styles from './ScheduleDetailPage.css';

type ScheduleDetailPageProps = {
  detail: ScheduleDetail;
  onBack: () => void;
  onCopyAddress: () => void;
  onOpenAttendance: () => void;
};

export function ScheduleDetailPage(props: ScheduleDetailPageProps) {
  return (
    <section class={styles.root}>
      <header class={cx(layout.subPageHeader, layout.centeredSubPageHeader)}>
        <IconButton type="button" tone="plain" size="md" onClick={props.onBack} aria-label="이전 화면으로 돌아가기">
          <IconArrowLeft class={icon24} />
        </IconButton>
        <strong class={layout.subPageTitle}>상세 스케줄</strong>
        <span class={layout.subPageSpacer} aria-hidden="true" />
      </header>

      <div class={styles.hero}>
        <h1 class={styles.title}>{props.detail.title}</h1>

        <div class={styles.metaList}>
          <div class={styles.metaItem}>
            <span class={styles.metaIconWrap}>
              <IconCalendar class={icon24} />
            </span>
            <div>
              <strong class={styles.metaTextStrong}>{props.detail.dateLabel}</strong>
            </div>
          </div>

          <div class={styles.metaItem}>
            <span class={styles.metaIconWrap}>
              <IconClock class={icon24} />
            </span>
            <div>
              <strong class={styles.metaTextStrong}>{props.detail.timeLabel}</strong>
            </div>
          </div>

          <div class={cx(styles.metaItem, styles.metaItemAlignStart)}>
            <span class={styles.metaIconWrap}>
              <IconPin class={icon24} />
            </span>
            <div class={styles.locationCopy}>
              <div>
                <strong class={styles.metaTextStrong}>{props.detail.location}</strong>
                <Show when={props.detail.address}>
                  <p class={styles.metaText}>{props.detail.address}</p>
                </Show>
              </div>
              <Show when={props.detail.address}>
                <Button
                  type="button"
                  tone="outline"
                  size="compact"
                  fullWidth={false}
                  class={styles.copyButton}
                  onClick={props.onCopyAddress}
                >
                  <IconCopy class={icon16} />
                  <span>주소 복사하기</span>
                </Button>
              </Show>
            </div>
          </div>
        </div>
      </div>

      <div class={styles.mapCard}>
        <SeminarAssetImage
          src={seminarAssetPaths.detailMap}
          class={styles.mapImage}
          fallback={<div class={styles.mapFallback}><ScheduleMapArt /></div>}
        />
      </div>

      <Show when={props.detail.notice}>
        <section class={styles.section}>
          <h2 class={styles.sectionTitle}>공지</h2>
          <p class={styles.noticeText}>{props.detail.notice}</p>
        </section>
      </Show>

      <Show when={props.detail.agenda.length > 0}>
        <div class={styles.agendaList}>
          <For each={props.detail.agenda}>
            {(group) => (
              <section class={styles.agendaGroup}>
                <div class={styles.agendaHead}>
                  <h2 class={styles.sectionTitle}>{group.label}</h2>
                  <span class={styles.agendaTimePill}>{group.timeRange}</span>
                </div>

                <div class={styles.agendaItems}>
                  <For each={group.items}>
                    {(item) => (
                      <article class={styles.agendaItem}>
                        <span class={styles.agendaOrder}>{item.order}</span>
                        <div class={styles.agendaCopy}>
                          <div class={styles.agendaTitleRow}>
                            <strong class={styles.agendaTitle}>{item.title}</strong>
                            <span class={styles.agendaStart}>{item.startTime}</span>
                          </div>
                          <Show when={item.description}>
                            <p class={styles.noticeText}>{item.description}</p>
                          </Show>
                        </div>
                      </article>
                    )}
                  </For>
                </div>
              </section>
            )}
          </For>
        </div>
      </Show>

      <Button
        type="button"
        tone="softAccent"
        class={styles.ctaButton}
        onClick={props.onOpenAttendance}
      >
        {props.detail.attendanceLabel}
      </Button>
    </section>
  );
}
