import type { ActivityCardDraft } from '../../app/types';
import { Button } from '../../shared/ui/button/Button';
import { IconArrowLeft } from '../../shared/ui/icons';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { cx } from '../../shared/utils/cx';
import * as styles from './ActivityCardEditPage.css';

type EditableField = keyof ActivityCardDraft;

type ActivityCardEditPageProps = {
  draft: ActivityCardDraft;
  canSave: boolean;
  onBack: () => void;
  onCycleField: (field: EditableField) => void;
  onSave: () => void;
};

const rowConfig: Array<{ label: string; field: EditableField; placeholder?: string }> = [
  { label: '기수', field: 'generationLabel' },
  { label: '플랫폼', field: 'platformLabel' },
  { label: '프로젝트 팀', field: 'projectTeamLabel', placeholder: '기수' },
  { label: '스태프', field: 'roleLabel', placeholder: '기수' },
];

export function ActivityCardEditPage(props: ActivityCardEditPageProps) {
  return (
    <section class={styles.root}>
      <header class={styles.header}>
        <IconButton type="button" tone="plain" size="lg" aria-label="이전 화면으로 돌아가기" onClick={props.onBack}>
          <IconArrowLeft class={icon24} />
        </IconButton>
        <h1 class={styles.title}>{props.canSave ? '활동 카드 편집' : '활동 카드'}</h1>
        <div class={styles.spacer} aria-hidden="true" />
      </header>

      <div class={styles.rows}>
        {rowConfig.map((row) => {
          const value = props.draft[row.field];
          return (
            <button type="button" class={styles.row} onClick={() => props.onCycleField(row.field)}>
              <span class={styles.rowLabel}>{row.label}</span>
              <span class={cx(styles.rowValue, !value && styles.rowValueMuted)}>
                {value ?? row.placeholder ?? ''}
              </span>
            </button>
          );
        })}
      </div>

      <div class={styles.action}>
        <Button
          type="button"
          tone="gradient"
          size="hero"
          disabled={!props.canSave}
          class={!props.canSave ? styles.saveDisabled : undefined}
          onClick={props.onSave}
        >
          저장
        </Button>
      </div>
    </section>
  );
}
