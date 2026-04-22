import { splitProps, type JSX, type ParentProps } from 'solid-js';
import { cx } from '../../utils/cx';
import { buttonRecipe } from './Button.css';

type ButtonProps = ParentProps<
  JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
    tone?: 'primary' | 'gradient' | 'secondary' | 'subtle' | 'outline' | 'softAccent';
    size?: 'compact' | 'md' | 'lg' | 'hero';
    fullWidth?: boolean;
  }
>;

export function Button(props: ButtonProps) {
  const [local, others] = splitProps(props, [
    'children',
    'class',
    'tone',
    'size',
    'fullWidth',
  ]);

  return (
    <button
      class={cx(
        buttonRecipe({
          tone: local.tone,
          size: local.size,
          fullWidth: local.fullWidth,
        }),
        local.class,
      )}
      {...others}
    >
      {local.children}
    </button>
  );
}
