import { splitProps, type JSX } from 'solid-js';
import { cx } from '../../utils/cx';
import * as styles from './SwitchControl.css';

type SwitchControlProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
  checked: boolean;
  ariaLabel: string;
};

export function SwitchControl(props: SwitchControlProps) {
  const [local, others] = splitProps(props, [
    'checked',
    'ariaLabel',
    'class',
    'type',
  ]);

  return (
    <button
      {...others}
      type={local.type ?? 'button'}
      role="switch"
      aria-checked={local.checked}
      aria-label={local.ariaLabel}
      class={cx(styles.root, local.checked ? styles.checked : styles.unchecked, local.class)}
    >
      <span
        class={cx(styles.knob, local.checked && styles.knobChecked)}
        aria-hidden="true"
      />
    </button>
  );
}
