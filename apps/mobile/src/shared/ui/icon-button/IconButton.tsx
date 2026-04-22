import { splitProps, type JSX, type ParentProps } from 'solid-js';
import { cx } from '../../utils/cx';
import { iconButtonRecipe } from './IconButton.css';

type IconButtonProps = ParentProps<
  JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
    tone?: 'plain' | 'subtle' | 'accent' | 'question' | 'inverted';
    size?: 'md' | 'lg' | 'camera' | 'book';
  }
>;

export function IconButton(props: IconButtonProps) {
  const [local, others] = splitProps(props, [
    'children',
    'class',
    'tone',
    'size',
  ]);

  return (
    <button
      class={cx(
        iconButtonRecipe({
          tone: local.tone,
          size: local.size,
        }),
        local.class,
      )}
      {...others}
    >
      {local.children}
    </button>
  );
}
