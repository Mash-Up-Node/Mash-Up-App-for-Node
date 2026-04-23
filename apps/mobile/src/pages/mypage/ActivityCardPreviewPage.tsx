import { Button } from '../../shared/ui/button/Button';
import { IconArrowLeft } from '../../shared/ui/icons';
import { icon24 } from '../../shared/ui/icon-styles.css';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import type { ActivityCardSnapshot } from '../../app/types';
import { ActivityProfileCard } from './ActivityProfileCard';
import * as styles from './ActivityCardPreviewPage.css';

type ActivityCardPreviewPageProps = {
  card: ActivityCardSnapshot;
  nickname: string;
  onBack: () => void;
  onDownload: () => void;
  onEdit: () => void;
};

export function ActivityCardPreviewPage(props: ActivityCardPreviewPageProps) {
  return (
    <section class={styles.root}>
      <header class={styles.header}>
        <IconButton type="button" tone="plain" size="lg" aria-label="이전 화면으로 돌아가기" onClick={props.onBack}>
          <IconArrowLeft class={icon24} />
        </IconButton>
        <h1 class={styles.title}>활동 카드</h1>
        <div class={styles.spacer} aria-hidden="true" />
      </header>

      <div class={styles.content}>
        <ActivityProfileCard card={props.card} nickname={props.nickname} class={styles.card} />
      </div>

      <div class={styles.actions}>
        <Button type="button" tone="secondary" size="hero" class={styles.downloadButton} onClick={props.onDownload}>
          다운로드
        </Button>
        <Button type="button" tone="gradient" size="hero" class={styles.editButton} onClick={props.onEdit}>
          편집
        </Button>
      </div>
    </section>
  );
}
