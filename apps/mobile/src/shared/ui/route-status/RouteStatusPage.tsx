import { Show } from 'solid-js';
import { Button } from '../button/Button';
import * as styles from './RouteStatusPage.css';

type RouteStatusPageProps = {
  title?: string;
  message?: string;
  isLoading?: boolean;
  actionLabel?: string;
  onAction?: () => void;
};

export function RouteStatusPage(props: RouteStatusPageProps) {
  return (
    <section class={styles.root}>
      <Show when={props.isLoading}>
        <div class={styles.spinner} aria-hidden="true" />
      </Show>
      <Show when={props.title}>
        <h1 class={styles.title}>{props.title}</h1>
      </Show>
      <Show when={props.message}>
        <p class={styles.message}>{props.message}</p>
      </Show>
      <Show when={props.actionLabel && props.onAction}>
        <Button
          type="button"
          tone="gradient"
          size="lg"
          class={styles.action}
          onClick={props.onAction}
        >
          {props.actionLabel}
        </Button>
      </Show>
    </section>
  );
}
