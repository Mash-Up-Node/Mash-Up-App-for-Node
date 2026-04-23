import { For, Match, Show, Switch, createMemo, createSignal } from 'solid-js';
import type { AttendanceCheckpoint, AttendanceMemberRecord, AttendancePlatformDetail } from '../../app/types';
import { ActivityProfileCard } from '../mypage/ActivityProfileCard';
import { InlineLinkIcon } from '../mypage/MyPageArt';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { IconArrowLeft, IconCake } from '../../shared/ui/icons';
import * as layout from '../../shared/ui/layout/PageLayout.css';
import { cx } from '../../shared/utils/cx';
import * as styles from './AttendancePlatformPage.css';

type AttendancePlatformPageProps = {
  detail: AttendancePlatformDetail;
  onBack: () => void;
};

export function AttendancePlatformPage(props: AttendancePlatformPageProps) {
  const [selectedMemberId, setSelectedMemberId] = createSignal<string | null>(null);

  const selectedMember = createMemo<AttendanceMemberRecord | null>(
    () => props.detail.members.find((member) => member.id === selectedMemberId()) ?? null,
  );

  return (
    <section class={styles.root}>
      <header class={cx(layout.subPageHeader, layout.centeredSubPageHeader)}>
        <IconButton type="button" tone="plain" size="md" onClick={props.onBack} aria-label="이전 화면으로 돌아가기">
          <IconArrowLeft class={icon24} />
        </IconButton>
        <h1 class={layout.subPageTitle}>
          {props.detail.platformName}({props.detail.memberCountLabel})
        </h1>
        <span class={layout.subPageSpacer} aria-hidden="true" />
      </header>

      <div class={styles.list}>
        <For each={props.detail.members}>
          {(member) => (
            <button
              type="button"
              class={styles.memberButton}
              onClick={() => setSelectedMemberId(member.id)}
              aria-label={`${member.name} 출석 정보 보기`}
            >
              <article class={styles.memberCard}>
                <strong class={styles.memberName}>{member.name}</strong>
                <div class={styles.verticalDivider} />
                <div class={styles.timeline}>
                  <For each={member.checkpoints}>
                    {(point, index) => (
                      <div class={styles.checkpoint}>
                        <div
                          class={cx(
                            styles.checkpointTrack,
                            index() === member.checkpoints.length - 1 && styles.checkpointLast,
                          )}
                        >
                          <span class={cx(styles.node, styles.nodeTone[point.tone])}>
                            <CheckpointGlyph checkpoint={point} />
                          </span>
                        </div>
                        <span class={styles.checkpointPrimary}>{point.primaryLabel}</span>
                        <span class={styles.checkpointSecondary}>{point.secondaryLabel}</span>
                      </div>
                    )}
                  </For>
                </div>
              </article>
            </button>
          )}
        </For>
      </div>

      <Show when={selectedMember()}>
        {(member) => (
          <>
            <div
              class={styles.overlay}
              aria-hidden="true"
              onClick={() => setSelectedMemberId(null)}
            />
            <section class={styles.sheet} aria-label={`${member().name} 출석 카드 요약`}>
              <div class={styles.sheetHandle} />
              <div class={styles.scorePanel}>
                <span class={styles.scoreLabel}>활동 점수</span>
                <strong class={styles.scoreValue}>{member().sheetProfile.score}점</strong>
              </div>

              <ActivityProfileCard
                card={member().sheetProfile.card}
                nickname={member().sheetProfile.nickname}
                class={styles.profileCard}
              />

              <section class={styles.introSection}>
                <h2 class={styles.introTitle}>소개</h2>
                <Show
                  when={
                    member().sheetProfile.intro.birthLabel ||
                    member().sheetProfile.intro.bio ||
                    member().sheetProfile.intro.chips.length > 0
                  }
                  fallback={<p class={styles.introEmpty}>아직 입력된 소개글이 없어요</p>}
                >
                  <Show when={member().sheetProfile.intro.birthLabel}>
                    <div class={styles.birthRow}>
                      <IconCake class={styles.inlineIcon} />
                      <span>{member().sheetProfile.intro.birthLabel}</span>
                    </div>
                  </Show>
                  <Show when={member().sheetProfile.intro.bio}>
                    <p class={styles.bio}>{member().sheetProfile.intro.bio}</p>
                  </Show>
                  <Show when={member().sheetProfile.intro.chips.length > 0}>
                    <div class={styles.chipList}>
                      <For each={member().sheetProfile.intro.chips.filter((chip) => chip.icon !== 'cake')}>
                        {(chip) => (
                          <span class={styles.chip}>
                            <Show when={chip.icon === 'link'}>
                              <InlineLinkIcon class={styles.inlineIcon} />
                            </Show>
                            {chip.label}
                          </span>
                        )}
                      </For>
                    </div>
                  </Show>
                </Show>
              </section>
            </section>
          </>
        )}
      </Show>
    </section>
  );
}

function CheckpointGlyph(props: { checkpoint: AttendanceCheckpoint }) {
  return (
    <Switch>
      <Match when={props.checkpoint.tone === 'final'}>
        <svg viewBox="0 0 24 24" class={styles.nodeCheck} aria-hidden="true">
          <path
            d="M7 12.4 10.2 15.6 17 8.8"
            fill="none"
            stroke="#ffffff"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </Match>
      <Match when={props.checkpoint.tone === 'final-warning'}>
        <svg viewBox="0 0 24 24" class={styles.nodeWarning} aria-hidden="true">
          <path
            d="M12 4.8 19 17H5z"
            fill="none"
            stroke="#ffffff"
            stroke-width="2.2"
            stroke-linejoin="round"
          />
          <path
            d="M12 10v3.6M12 16.6h.01"
            stroke="#ffffff"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </Match>
      <Match when={true}>
        <span class={styles.nodeInnerDot} />
      </Match>
    </Switch>
  );
}
