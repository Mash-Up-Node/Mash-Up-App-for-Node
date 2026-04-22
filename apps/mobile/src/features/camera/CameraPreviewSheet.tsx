import { Show, type Accessor } from 'solid-js';
import type { CameraCapture } from '../../app/types';
import { Button } from '../../shared/ui/button/Button';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon18, icon24 } from '../../shared/ui/icon-styles.css';
import { IconArrowLeft, IconCamera } from '../../shared/ui/icons';
import * as styles from './CameraPreviewSheet.css';

type CameraPreviewSheetProps = {
  capture: CameraCapture | null;
  onClose: () => void;
  onRetake: () => void;
};

export function CameraPreviewSheet(props: CameraPreviewSheetProps) {
  return (
    <Show when={props.capture}>
      {(capture: Accessor<CameraCapture>) => (
        <section class={styles.root} aria-label="카메라 결과 미리보기">
          <div class={styles.header}>
            <IconButton type="button" tone="subtle" size="camera" onClick={props.onClose} aria-label="이전 화면으로 돌아가기">
              <IconArrowLeft class={icon24} />
            </IconButton>

            <div class={styles.chip}>
              <IconCamera class={icon18} />
              <span>{capture().source === 'restored' ? '복구된 촬영본' : '방금 촬영한 사진'}</span>
            </div>
          </div>

          <div class={styles.card}>
            <img
              src={capture().url}
              alt="방금 촬영한 사진 미리보기"
              class={styles.image}
            />
          </div>

          <div class={styles.copy}>
            <strong class={styles.title}>매숑이 관찰 기록</strong>
            <p class={styles.description}>촬영이 끝났어요. 뒤로 가기로 닫거나, 한 번 더 찍어서 최신 이미지를 덮어쓸 수 있어요.</p>
          </div>

          <div class={styles.actions}>
            <Button type="button" tone="secondary" onClick={props.onClose}>
              뒤로 가기
            </Button>
            <Button type="button" tone="primary" onClick={props.onRetake}>
              다시 촬영
            </Button>
          </div>
        </section>
      )}
    </Show>
  );
}
