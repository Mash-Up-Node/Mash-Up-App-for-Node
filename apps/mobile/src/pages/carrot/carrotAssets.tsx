import carrotIcon from '../../shared/ui/assets/icon/carrot.svg';
import * as styles from './CarrotPage.css';

export function CarrotGuideArt() {
  return (
    <svg viewBox="0 0 260 220" class={styles.guideArt} aria-hidden="true">
      <ellipse cx="152" cy="154" rx="54" ry="38" fill="rgba(114, 59, 27, 0.78)" />
      <image href={carrotIcon} x="104" y="12" width="128" height="128" transform="rotate(18 168 76)" />

      <g transform="translate(36 86)">
        <circle cx="34" cy="44" r="27" fill="#ffd66f" />
        <path d="M20 28h28l8 11-7 35H19l-7-35 8-11Z" fill="#f4c548" />
        <path d="M34 36 49 50H19l15-14Z" fill="#6a36ff" />
        <path d="M34 36 49 50V28Z" fill="#ff7f7f" />
        <path d="M18 27h32" stroke="#fff4cf" stroke-width="6" stroke-linecap="round" />
        <circle cx="34" cy="44" r="22" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="5" />
      </g>

      <g transform="translate(66 86)">
        <path
          d="M38 10c6-16 18-11 20 3l3 20-18 2-5-25Z"
          fill="#ffffff"
          stroke="#d7ddef"
          stroke-width="4"
          stroke-linejoin="round"
        />
        <path
          d="M88 10c-6-16-18-11-20 3l-3 20 18 2 5-25Z"
          fill="#ffffff"
          stroke="#d7ddef"
          stroke-width="4"
          stroke-linejoin="round"
        />
        <path
          d="M34 53c5-23 28-37 52-32 19 4 33 21 36 42 2 10-5 17-16 17H50c-11 0-18-7-16-17Z"
          fill="#ffffff"
          stroke="#d7ddef"
          stroke-width="4"
        />
        <ellipse cx="62" cy="50" rx="5" ry="8" fill="#2d3440" />
        <ellipse cx="84" cy="50" rx="6" ry="9" fill="#2d3440" />
        <rect x="51" y="33" width="15" height="5" rx="2.5" transform="rotate(8 51 33)" fill="#2d3440" />
        <path d="M69 61c2-3 7-4 11-3" stroke="#2d3440" stroke-width="3.5" stroke-linecap="round" />
        <path d="M67 79c7 7 15 10 24 10 9 0 18-3 26-10" stroke="#ffffff" stroke-width="8" stroke-linecap="round" />
      </g>
    </svg>
  );
}
