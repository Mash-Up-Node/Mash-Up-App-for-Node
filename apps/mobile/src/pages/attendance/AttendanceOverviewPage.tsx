import { For } from 'solid-js';
import type { AttendanceOverviewSnapshot, AttendancePlatformId } from '../../app/types';
import { ActivityCardMascot } from '../mypage/MyPageArt';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { IconArrowLeft, IconMegaphone } from '../../shared/ui/icons';
import * as layout from '../../shared/ui/layout/PageLayout.css';
import { cx } from '../../shared/utils/cx';
import * as styles from './AttendanceOverviewPage.css';

type AttendanceOverviewPageProps = {
  snapshot: AttendanceOverviewSnapshot;
  onBack: () => void;
  onOpenPlatform: (platformId: AttendancePlatformId) => void;
};

export function AttendanceOverviewPage(props: AttendanceOverviewPageProps) {
  return (
    <section class={styles.root}>
      <header class={cx(layout.subPageHeader, layout.centeredSubPageHeader)}>
        <IconButton type="button" tone="plain" size="md" onClick={props.onBack} aria-label="이전 화면으로 돌아가기">
          <IconArrowLeft class={icon24} />
        </IconButton>
        <h1 class={layout.subPageTitle}>플랫폼별 출석현황</h1>
        <span class={layout.subPageSpacer} aria-hidden="true" />
      </header>

      <div class={styles.noticeBanner}>
        <IconMegaphone class={styles.noticeIcon} />
        <p class={styles.noticeText}>{props.snapshot.notice}</p>
      </div>

      <div class={styles.grid}>
        <For each={props.snapshot.platforms}>
          {(platform) => (
            <button
              type="button"
              class={styles.cardButton}
              onClick={() => props.onOpenPlatform(platform.id)}
              aria-label={`${platform.name} 출석현황 보기`}
            >
              <article class={styles.card}>
                <ActivityCardMascot variant={platform.mascotVariant} class={styles.mascotArt} />
                <strong class={styles.platformName}>{platform.name}</strong>
                <div class={styles.divider} />
                <div
                  class={cx(
                    styles.metrics,
                    platform.metrics.length === 1 && styles.metricsSingle,
                  )}
                >
                  <For each={platform.metrics}>
                    {(metric) => (
                      <div class={styles.metric}>
                        <span class={styles.metricLabel}>{metric.label}</span>
                        <strong class={cx(styles.metricValue, styles.metricTone[metric.tone])}>
                          {metric.value}
                        </strong>
                      </div>
                    )}
                  </For>
                </div>
              </article>
            </button>
          )}
        </For>
      </div>
    </section>
  );
}
