import { For } from 'solid-js';
import type { MoreMenuItem } from '../../app/types';
import { IconButton } from '../../shared/ui/icon-button/IconButton';
import { icon26 } from '../../shared/ui/icon-styles.css';
import {
  IconArrowLeft,
  IconBell,
  IconCake,
  IconCarrot,
  IconGear,
  IconMascot,
} from '../../shared/ui/icons';
import * as layout from '../../shared/ui/layout/PageLayout.css';
import { cx } from '../../shared/utils/cx';
import * as styles from './MorePage.css';

type MorePageProps = {
  items: MoreMenuItem[];
  onBack: () => void;
  onSelect: (key: MoreMenuItem['key']) => void;
};

const iconByKey = {
  birthday: IconCake,
  mascot: IconMascot,
  carrot: IconCarrot,
  notifications: IconBell,
  settings: IconGear,
} satisfies Record<MoreMenuItem['key'], typeof IconCake>;

export function MorePage(props: MorePageProps) {
  return (
    <section class={styles.root}>
      <header class={cx(layout.subPageHeader, layout.centeredSubPageHeader)}>
        <IconButton
          type="button"
          tone="plain"
          size="md"
          onClick={props.onBack}
          aria-label="이전 화면으로 돌아가기"
        >
          <IconArrowLeft class={icon26} />
        </IconButton>
        <strong class={layout.subPageTitle}>더 보기</strong>
        <span class={layout.subPageSpacer} aria-hidden="true" />
      </header>

      <div class={styles.list}>
        <For each={props.items}>
          {(item) => {
            const Icon = iconByKey[item.key];

            return (
              <button
                type="button"
                class={styles.item}
                onClick={() => props.onSelect(item.key)}
              >
                <span class={cx(styles.iconWrap, styles.iconTone[item.key])}>
                  <Icon class={icon26} />
                </span>
                <span>{item.label}</span>
              </button>
            );
          }}
        </For>
      </div>
    </section>
  );
}
