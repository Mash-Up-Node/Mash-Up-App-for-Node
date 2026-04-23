import type { ActivityCardSnapshot } from '../../app/types';
import { cx } from '../../shared/utils/cx';
import { ActivityCardMascot } from './MyPageArt';
import * as styles from './ActivityProfileCard.css';

type ActivityProfileCardProps = {
  card: ActivityCardSnapshot;
  nickname: string;
  compact?: boolean;
  class?: string;
};

export function ActivityProfileCard(props: ActivityProfileCardProps) {
  const chips = () => props.card.chips.filter(Boolean);

  return (
    <article
      class={cx(
        styles.card,
        styles.cardTone[props.card.theme],
        props.compact && styles.compact,
        props.class,
      )}
    >
      <div class={styles.head}>
        <span class={styles.cornerLabel}>{props.card.generationLabel}</span>
        <span class={styles.cornerLabel}>{props.card.statusLabel}</span>
      </div>

      <div class={styles.mascotWrap}>
        <ActivityCardMascot
          variant={props.card.artVariant}
          class={props.compact ? styles.compactArt : styles.mascotArt}
        />
      </div>

      <strong class={styles.nickname}>{props.nickname}</strong>

      <div class={styles.chips}>
        {chips().length > 0 ? (
          chips().map((chip) => (
            <span class={cx(styles.chip, styles.chipTone[props.card.theme])}>{chip}</span>
          ))
        ) : (
          <span class={styles.emptyChip}>카드 정보가 아직 없어요</span>
        )}
      </div>
    </article>
  );
}
