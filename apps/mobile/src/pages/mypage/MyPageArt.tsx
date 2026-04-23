import type { ActivityCardArtVariant, ActivityHistoryIcon } from '../../app/types';

type ArtProps = {
  class?: string;
};

export function ActivityCardMascot(props: ArtProps & { variant: ActivityCardArtVariant }) {
  return (
    <svg viewBox="0 0 220 140" class={props.class} aria-hidden="true">
      <g>
        <path
          d="M76 32c7-18 24-12 26 4l3 24-24 2-5-30z"
          fill="#ffffff"
          stroke="#bcc5e2"
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="M144 32c-7-18-24-12-26 4l-3 24 24 2 5-30z"
          fill="#ffffff"
          stroke="#bcc5e2"
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="M70 82c5-24 29-40 55-35 21 4 37 23 40 46 2 10-5 17-17 17H86c-12 0-19-7-17-17l1-11z"
          fill="#ffffff"
          stroke="#bcc5e2"
          stroke-width="5"
        />
        <ellipse cx="100" cy="73" rx="5" ry="8.5" fill="#232833" />
        <ellipse cx="122" cy="73" rx="5.8" ry="9.4" fill="#232833" />
        <rect x="88" y="53" width="16" height="6" rx="3" transform="rotate(8 88 53)" fill="#232833" />
        <path d="M106 84c2.5-3 7.2-4 11.8-3" stroke="#232833" stroke-width="4" stroke-linecap="round" />
      </g>

      <ShowVariant variant={props.variant} />
    </svg>
  );
}

function ShowVariant(props: { variant: ActivityCardArtVariant }) {
  switch (props.variant) {
    case 'apple':
      return (
        <g transform="translate(118 58)">
          <path d="M20 6c11-8 25-2 28 12 4 18-9 32-23 32S-1 37 2 22C4 12 11 8 20 6z" fill="#ff5b72" />
          <path d="M24 4c0-10 8-16 15-16" stroke="#7e1a25" stroke-width="4" stroke-linecap="round" />
          <path d="M30 0c8-1 13 4 15 10" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
          <circle cx="17" cy="22" r="3" fill="#451418" />
          <path d="M12 31c6 5 14 5 20 0" stroke="#451418" stroke-width="3" stroke-linecap="round" />
        </g>
      );
    case 'creature':
      return (
        <g transform="translate(132 44)">
          <path
            d="M20 0c14 2 24 12 25 24 2 18-16 32-34 31-18 0-28-14-26-28C-13 13 1 1 20 0z"
            fill="#f04c67"
          />
          <circle cx="12" cy="21" r="3" fill="#3b1117" />
          <path d="M18 30c5 4 12 4 18 0" stroke="#3b1117" stroke-width="3" stroke-linecap="round" />
          <path d="M40 -4l7-14M49 4l11-7" stroke="#fff6c7" stroke-width="5" stroke-linecap="round" />
          <path d="M44 8l10 5" stroke="#fff6c7" stroke-width="5" stroke-linecap="round" />
        </g>
      );
    case 'leaf-cap':
      return (
        <g transform="translate(86 14)">
          <path d="M17 21c5-16 21-20 36-14 13 5 20 19 14 34H11c-1-7 0-13 6-20z" fill="#3fd7b2" />
          <path d="M38 14c2-10 10-17 20-18" stroke="#ffffff" stroke-width="4" stroke-linecap="round" />
          <circle cx="30" cy="25" r="2.5" fill="#143127" />
          <circle cx="38" cy="25" r="2.5" fill="#143127" />
          <path d="M27 33c4 3 10 3 14 0" stroke="#143127" stroke-width="3" stroke-linecap="round" />
        </g>
      );
    case 'frog-hat':
      return (
        <g transform="translate(80 8)">
          <path d="M18 24C19 10 32 2 49 4c18 1 31 13 32 29H14c0-3 1-6 4-9z" fill="#1fcb57" />
          <circle cx="30" cy="17" r="7" fill="#1fcb57" />
          <circle cx="57" cy="17" r="7" fill="#1fcb57" />
          <circle cx="30" cy="17" r="2.4" fill="#10351c" />
          <circle cx="57" cy="17" r="2.4" fill="#10351c" />
          <path d="M37 25c4 3 9 3 13 0" stroke="#10351c" stroke-width="3" stroke-linecap="round" />
        </g>
      );
    case 'goggle':
      return (
        <g transform="translate(82 53)">
          <circle cx="22" cy="20" r="12" fill="#ffd159" />
          <circle cx="49" cy="20" r="12" fill="#ffd159" />
          <circle cx="22" cy="20" r="8" fill="none" stroke="#2c425f" stroke-width="3" />
          <circle cx="49" cy="20" r="8" fill="none" stroke="#2c425f" stroke-width="3" />
          <path d="M34 20h3" stroke="#2c425f" stroke-width="3" stroke-linecap="round" />
          <path d="M10 19H0M61 19h12" stroke="#ffd159" stroke-width="4" stroke-linecap="round" />
        </g>
      );
    case 'sunglasses':
    default:
      return (
        <g transform="translate(84 58)">
          <rect x="0" y="8" width="58" height="18" rx="8" fill="#232833" />
          <rect x="4" y="12" width="23" height="10" rx="5" fill="#1f2430" />
          <rect x="31" y="12" width="23" height="10" rx="5" fill="#1f2430" />
          <path d="M27 17h4" stroke="#59606f" stroke-width="3" stroke-linecap="round" />
          <path d="M-6 2 3 12M64 12l10-8" stroke="#232833" stroke-width="4" stroke-linecap="round" />
          <path d="M-13 6l7 13 13 7-13 7-7 13-7-13-13-7 13-7 7-13z" fill="#ffcd2f" />
        </g>
      );
  }
}

export function ActivityHistoryBadge(props: ArtProps & { icon: ActivityHistoryIcon }) {
  const tone = badgeToneMap[props.icon];

  return (
    <svg viewBox="0 0 64 64" class={props.class} aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="16" fill={tone.surface} stroke={tone.border} stroke-width="2" />
      {renderHistoryIcon(props.icon)}
    </svg>
  );
}

const badgeToneMap: Record<ActivityHistoryIcon, { surface: string; border: string }> = {
  attend: { surface: '#d6fff2', border: '#9de7d0' },
  absent: { surface: '#ffe3ea', border: '#ffc2ce' },
  late: { surface: '#fff1c7', border: '#ffd873' },
  crown: { surface: '#ffe8a6', border: '#ffcc54' },
  'crown-muted': { surface: '#edf0ff', border: '#c7cfe9' },
  'medal-gold': { surface: '#ffe8a6', border: '#ffcc54' },
  'medal-purple': { surface: '#ece6ff', border: '#cbbcff' },
  staff: { surface: '#d8f2ff', border: '#9cd7f0' },
  devil: { surface: '#ffe0e8', border: '#ffbdcb' },
  ruler: { surface: '#ffe8a6', border: '#ffcc54' },
  'star-book': { surface: '#ece6ff', border: '#cbbcff' },
  'rocket-success': { surface: '#ece6ff', border: '#cbbcff' },
  'rocket-fail': { surface: '#ece6ff', border: '#cbbcff' },
};

function renderHistoryIcon(icon: ActivityHistoryIcon) {
  switch (icon) {
    case 'attend':
      return (
        <>
          <circle cx="32" cy="32" r="15" fill="#29d3a0" />
          <circle cx="27" cy="28" r="2.1" fill="#1e2330" />
          <circle cx="37" cy="28" r="2.1" fill="#1e2330" />
          <path d="M26 37c4 4 8 4 12 0" stroke="#1e2330" stroke-width="3" stroke-linecap="round" />
        </>
      );
    case 'absent':
      return (
        <>
          <circle cx="32" cy="32" r="15" fill="#ff678b" />
          <circle cx="27" cy="28" r="2.1" fill="#1e2330" />
          <circle cx="37" cy="28" r="2.1" fill="#1e2330" />
          <path d="M26 38c4-4 8-4 12 0" stroke="#1e2330" stroke-width="3" stroke-linecap="round" />
        </>
      );
    case 'late':
      return (
        <>
          <circle cx="32" cy="32" r="15" fill="#ffc73f" />
          <circle cx="27" cy="28" r="2.1" fill="#1e2330" />
          <circle cx="37" cy="28" r="2.1" fill="#1e2330" />
          <path d="M26 36.5c4 2 8 2 12 0" stroke="#1e2330" stroke-width="3" stroke-linecap="round" />
        </>
      );
    case 'crown':
    case 'crown-muted':
      return (
        <>
          <path d="M18 42h28l-2-16-8 8-8-12-8 12-8-8-2 16z" fill={icon === 'crown' ? '#ffd159' : '#d6dbf0'} stroke="#353b4a" stroke-width="2.3" />
          <circle cx="20" cy="27" r="2" fill="#353b4a" />
          <circle cx="32" cy="21" r="2" fill="#353b4a" />
          <circle cx="44" cy="27" r="2" fill="#353b4a" />
        </>
      );
    case 'medal-gold':
    case 'medal-purple':
      return (
        <>
          <path d="M24 14h8l4 9-8 7-8-7 4-9z" fill={icon === 'medal-gold' ? '#ffd159' : '#7c52ff'} />
          <circle cx="32" cy="35" r="12" fill={icon === 'medal-gold' ? '#ffd159' : '#8f72ff'} stroke="#353b4a" stroke-width="2.2" />
          <path d="M28 35l3 3 5-6" stroke="#353b4a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        </>
      );
    case 'staff':
      return (
        <>
          <path d="M16 39h32" stroke="#2f455a" stroke-width="2.4" />
          <path d="M20 38 28 23h8l8 15" fill="none" stroke="#2f455a" stroke-width="2.4" stroke-linejoin="round" />
          <path d="M24 24h16" stroke="#2f455a" stroke-width="2.4" />
          <path d="M26 24v5M38 24v5" stroke="#2f455a" stroke-width="2.4" stroke-linecap="round" />
        </>
      );
    case 'devil':
      return (
        <>
          <path d="M22 18 27 10M42 18l-5-8" stroke="#a01f3c" stroke-width="3" stroke-linecap="round" />
          <path d="M18 36c2-12 11-20 21-20s19 8 21 20c1 6-4 10-10 10H28c-6 0-11-4-10-10z" fill="#ff6b81" stroke="#2a2130" stroke-width="2.2" />
          <circle cx="28" cy="30" r="2" fill="#1e2330" />
          <circle cx="36" cy="30" r="2" fill="#1e2330" />
          <path d="M27 38c3-2 7-2 10 0" stroke="#1e2330" stroke-width="2.6" stroke-linecap="round" />
        </>
      );
    case 'ruler':
      return (
        <>
          <rect x="18" y="22" width="28" height="12" rx="6" fill="#ffd159" stroke="#353b4a" stroke-width="2.2" transform="rotate(-35 32 28)" />
          <path d="M22 33h4M27 29h3M31 26h4M36 22h3" stroke="#353b4a" stroke-width="2" stroke-linecap="round" transform="rotate(-35 32 28)" />
        </>
      );
    case 'star-book':
      return (
        <>
          <path d="M18 22h28a4 4 0 0 1 4 4v18H22a4 4 0 0 0-4 4V22z" fill="#fff7bf" stroke="#473972" stroke-width="2.2" />
          <path d="M18 22v22a4 4 0 0 1 4-4h28" fill="none" stroke="#473972" stroke-width="2.2" />
          <path d="m34 18 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6z" fill="#ffcd2f" stroke="#473972" stroke-width="2" />
        </>
      );
    case 'rocket-success':
    case 'rocket-fail':
      return (
        <>
          <path d="M38 18c-7 1-13 5-17 12l8 8c7-4 11-10 12-17l7-3-3 7z" fill="#f4f7ff" stroke="#5f4ab4" stroke-width="2.2" />
          <circle cx="35" cy="25" r="3" fill="#5f4ab4" />
          <path d="M21 38l-5 8 8-5z" fill="#f7a8bf" />
          <path d="M24 35l-7 2 2-7" fill="#ffd159" />
          <path
            d={icon === 'rocket-success' ? 'M19 23l5 2M16 27l5 2' : 'M18 22l6 6M24 22l-6 6'}
            stroke="#5f4ab4"
            stroke-width="2.4"
            stroke-linecap="round"
          />
        </>
      );
  }
}

export function InlineLinkIcon(props: ArtProps) {
  return (
    <svg viewBox="0 0 20 20" class={props.class} aria-hidden="true">
      <path
        d="M8.2 11.8 6.4 13.6a2.8 2.8 0 1 1-4-4l2.1-2.1a2.8 2.8 0 0 1 4 0M11.8 8.2l1.8-1.8a2.8 2.8 0 1 1 4 4l-2.1 2.1a2.8 2.8 0 0 1-4 0M7 10h6"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
