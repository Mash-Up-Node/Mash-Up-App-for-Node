import { Show, createSignal, type JSX } from 'solid-js';

export const seminarAssetPaths = {
  weeklyFree: '/assets/seminar/weekly-free.png',
  weeklyPreparing: '/assets/seminar/weekly-preparing.png',
  weeklyWaiting: '/assets/seminar/weekly-waiting.png',
  weeklyNoticeEmpty: '/assets/seminar/weekly-notice-empty.png',
  detailMap: '/assets/seminar/detail-map.png',
} as const;

type SeminarAssetImageProps = {
  src: string;
  alt?: string;
  class: string;
  fallback: JSX.Element;
};

export function SeminarAssetImage(props: SeminarAssetImageProps) {
  const [hasError, setHasError] = createSignal(false);

  return (
    <Show
      when={!hasError()}
      fallback={props.fallback}
    >
      <img
        src={props.src}
        alt={props.alt ?? ''}
        class={props.class}
        loading="lazy"
        onError={() => setHasError(true)}
      />
    </Show>
  );
}
