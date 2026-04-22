import * as styles from './illustrations.css';

export function MascotHeroArt() {
  return (
    <svg viewBox="0 0 320 330" class={styles.heroArt} aria-hidden="true">
      <defs>
        <linearGradient id="loopGradient" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stop-color="#d5bbff" />
          <stop offset="50%" stop-color="#b7caff" />
          <stop offset="100%" stop-color="#6cd3ff" />
        </linearGradient>
        <linearGradient id="cloudGradient" x1="0%" x2="100%">
          <stop offset="0%" stop-color="#b2b3f4" />
          <stop offset="100%" stop-color="#8ea3e8" />
        </linearGradient>
        <linearGradient id="cupGradient" x1="0%" x2="100%">
          <stop offset="0%" stop-color="#b79cff" />
          <stop offset="100%" stop-color="#e7ddff" />
        </linearGradient>
      </defs>

      <g opacity="0.95">
        <path
          d="M72 42c-22 0-40 18-40 40v28c0 24 19 43 43 43h47c23 0 41-18 41-41V84c0-23-18-42-41-42H72z"
          fill="url(#loopGradient)"
        />
        <path
          d="M77 144c-29 0-52 23-52 52v35c0 29 23 52 52 52h54c28 0 51-23 51-51v-36c0-29-23-52-52-52H77z"
          fill="url(#loopGradient)"
        />
        <path
          d="M168 42c-22 0-40 18-40 40v28c0 24 19 43 43 43h47c23 0 41-18 41-41V84c0-23-18-42-41-42h-50z"
          fill="url(#loopGradient)"
        />
        <path
          d="M173 144c-29 0-52 23-52 52v35c0 29 23 52 52 52h54c28 0 51-23 51-51v-36c0-29-23-52-52-52h-54z"
          fill="url(#loopGradient)"
        />
      </g>

      <path
        d="M220 63c18-12 44 3 46 24 18-4 33 13 30 31H177c-5-29 19-61 43-55z"
        fill="url(#cloudGradient)"
        opacity="0.24"
      />
      <path
        d="M36 183c11-9 27-1 29 12 12-2 23 8 23 21H12c0-18 13-36 24-33z"
        fill="#85aeea"
        opacity="0.32"
      />

      <g fill="#ffffff">
        <path d="M118 108c8-25 32-20 35 3l5 41-32 3-8-47z" />
        <path d="M206 110c-8-25-32-20-35 3l-5 41 32 3 8-47z" />
        <path
          d="M96 171c10-38 48-61 86-51 33 9 57 39 62 74 3 20-10 32-30 31h-97c-20 1-33-10-30-31 1-8 4-16 9-23z"
        />
      </g>

      <ellipse cx="145" cy="172" rx="7" ry="12" fill="#2d3440" />
      <ellipse cx="176" cy="171" rx="9" ry="14" fill="#2d3440" />
      <rect
        x="131"
        y="146"
        width="21"
        height="8"
        rx="4"
        transform="rotate(6 131 146)"
        fill="#2d3440"
      />
      <path d="M151 191c4-6 10-8 17-7" stroke="#2d3440" stroke-width="4" stroke-linecap="round" />
      <path d="M156 184c1 9 0 14-3 17" stroke="#2d3440" stroke-width="4" stroke-linecap="round" />

      <path
        d="M124 234c6-10 22-13 33-4l12 10-17 20-21-10c-10-5-13-10-7-16z"
        fill="#d9dff7"
      />
      <path
        d="M155 228c10-12 28-11 37 2l18 27-20 11-22-15c-9-6-17-15-13-25z"
        fill="#d9dff7"
      />
      <path d="M121 279c-9 0-17-8-17-17s8-17 17-17 17 8 17 17-8 17-17 17z" fill="#d9dff7" />
      <path d="M198 279c-9 0-17-8-17-17s8-17 17-17 17 8 17 17-8 17-17 17z" fill="#d9dff7" />
      <circle cx="118" cy="262" r="3" fill="#9da7d7" />
      <circle cx="124" cy="268" r="3" fill="#9da7d7" />
      <circle cx="114" cy="270" r="3" fill="#9da7d7" />
      <circle cx="195" cy="262" r="3" fill="#9da7d7" />
      <circle cx="201" cy="268" r="3" fill="#9da7d7" />
      <circle cx="191" cy="270" r="3" fill="#9da7d7" />

      <path d="M143 231h34l8 17-10 31h-45l-2-31 15-17z" fill="url(#cupGradient)" />
      <path d="M134 248h43" stroke="#cfd7fa" stroke-width="8" stroke-linecap="round" />
      <path d="M192 222c7 5 13 12 17 21" stroke="#cfd7fa" stroke-width="8" stroke-linecap="round" />
      <path d="M195 215c7 4 14 13 19 24" stroke="#cfd7fa" stroke-width="8" stroke-linecap="round" />
      <path d="M158 252l15 14h-30l15-14z" fill="#5933e9" />
      <path d="M158 252l15 14v-20z" fill="#ff6161" />

      <path d="M48 231l8 17 17 8-17 8-8 17-8-17-17-8 17-8 8-17z" fill="#ffffff" opacity="0.9" />
      <path d="M76 277l5 10 10 5-10 5-5 10-5-10-10-5 10-5 5-10z" fill="#ffffff" opacity="0.85" />
    </svg>
  );
}

export function ActivityCardArt() {
  return (
    <svg viewBox="0 0 260 150" class={styles.activityArt} aria-hidden="true">
      <defs>
        <linearGradient id="cardGlow" x1="0%" x2="100%">
          <stop offset="0%" stop-color="#ffe9a8" />
          <stop offset="100%" stop-color="#ffd05a" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="260" height="150" rx="32" fill="url(#cardGlow)" opacity="0.06" />
      <path
        d="M88 34c7-18 24-11 26 4l4 26-24 2-6-32z"
        fill="#ffffff"
        stroke="#c7cce0"
        stroke-width="5"
        stroke-linejoin="round"
      />
      <path
        d="M156 34c-7-18-24-11-26 4l-4 26 24 2 6-32z"
        fill="#ffffff"
        stroke="#c7cce0"
        stroke-width="5"
        stroke-linejoin="round"
      />
      <path
        d="M82 84c6-27 32-44 59-38 22 5 38 25 41 49 2 11-6 18-18 18h-67c-12 0-20-7-18-18 1-4 1-8 3-11z"
        fill="#ffffff"
        stroke="#c7cce0"
        stroke-width="5"
      />
      <ellipse cx="116" cy="78" rx="5" ry="9" fill="#2d3440" />
      <ellipse cx="139" cy="78" rx="6" ry="10" fill="#2d3440" />
      <rect
        x="105"
        y="58"
        width="16"
        height="6"
        rx="3"
        transform="rotate(7 105 58)"
        fill="#2d3440"
      />
      <path d="M123 89c3-4 8-5 12-4" stroke="#2d3440" stroke-width="4" stroke-linecap="round" />

      <path
        d="M155 79c15-14 32-13 40 0 6 10 3 26-9 36-12 9-30 11-42 0-13-12-7-27 11-36z"
        fill="#ff5f7d"
      />
      <circle cx="178" cy="86" r="3" fill="#4f1620" />
      <path d="M171 94c3 4 9 4 14 1" stroke="#4f1620" stroke-width="3" stroke-linecap="round" />
      <path d="M188 68l7-14" stroke="#ffffff" stroke-width="5" stroke-linecap="round" />
      <path d="M198 74l11-7" stroke="#ffffff" stroke-width="5" stroke-linecap="round" />
    </svg>
  );
}

export function ScheduleMapArt() {
  return (
    <svg viewBox="0 0 320 150" class={styles.scheduleMapArt} aria-hidden="true">
      <rect x="0" y="0" width="320" height="150" rx="28" fill="#f7f3ed" />
      <path d="M8 32 80 10l62 34 82-24 88 18" stroke="#e4d8c6" stroke-width="14" stroke-linecap="round" />
      <path d="M20 112 86 92l54 20 84-32 66 14" stroke="#e7ddd0" stroke-width="12" stroke-linecap="round" />
      <path d="M150 10v130M244 6v136M80 0v150" stroke="#ece3d9" stroke-width="6" opacity="0.9" />
      <path d="M156 22 128 64l22 40" stroke="#6b3df6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <path d="M150 102c0-15 12-27 27-27s27 12 27 27c0 21-27 40-27 40s-27-19-27-40Z" fill="#6b3df6" />
      <path d="M169 100c0-5 4-9 9-9s9 4 9 9c0 7-9 13-9 13s-9-6-9-13Z" fill="#ffffff" />
      <path d="M173 95c.4-1.5 2.3-2 3.1-.4l.6 1.2-.3 2.3h-2.4l-1-3.1ZM183 95c-.4-1.5-2.3-2-3.1-.4l-.6 1.2.3 2.3h2.4l1-3.1Z" fill="#1f2430" opacity="0.9" />
      <circle cx="173.5" cy="102" r="1.1" fill="#1f2430" />
      <circle cx="180.5" cy="102" r="1.1" fill="#1f2430" />
    </svg>
  );
}

export function CarrotHeroArt() {
  return (
    <svg viewBox="0 0 220 220" class={styles.carrotHeroArt} aria-hidden="true">
      <path
        d="M144 44c13-14 30-13 35-5 5 9 0 21-12 31l-23-26Z"
        fill="#1eb36c"
      />
      <path
        d="M131 40c8-18 23-25 31-22 9 3 11 17 4 34L131 40Z"
        fill="#1ba960"
      />
      <path
        d="M92 54c35-13 75 11 88 54 9 32-1 70-30 101-11 12-31 5-31-12V150l-26-6c-22-5-44-26-52-55-11-41 7-75 51-90Z"
        fill="#ff8b4d"
      />
      <path d="M91 94l25 25M118 83l17 17M85 129l22 22" stroke="#ef6c1f" stroke-width="12" stroke-linecap="round" />
    </svg>
  );
}

export function MascotRoomArt() {
  return (
    <svg viewBox="0 0 320 370" class={styles.mascotRoomArt} aria-hidden="true">
      <defs>
        <linearGradient id="roomWindow" x1="50%" x2="50%" y1="0%" y2="100%">
          <stop offset="0%" stop-color="#c9c9ff" />
          <stop offset="100%" stop-color="#93d8ff" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="330" rx="118" ry="22" fill="#f3688e" opacity="0.24" />

      <path
        d="M93 96c0-54 31-83 67-83s67 29 67 83v178H93V96Z"
        fill="url(#roomWindow)"
        stroke="#fb86a5"
        stroke-width="10"
      />
      <path d="M109 92h102" stroke="#fb86a5" stroke-width="8" stroke-linecap="round" />
      <path d="M160 18v32" stroke="#fb86a5" stroke-width="5" stroke-linecap="round" />
      <path d="M133 22h54" stroke="#fb86a5" stroke-width="12" stroke-linecap="round" />
      <circle cx="120" cy="116" r="30" fill="#ffffff" opacity="0.28" />
      <ellipse cx="202" cy="120" rx="30" ry="18" fill="#ffffff" opacity="0.26" />
      <ellipse cx="100" cy="196" rx="26" ry="16" fill="#ffffff" opacity="0.22" />
      <ellipse cx="222" cy="182" rx="24" ry="14" fill="#ffffff" opacity="0.2" />

      <path d="M60 244h44v8H60z" fill="#ef6d8c" />
      <path d="M64 212h36v34H64z" fill="#f9f0f4" stroke="#ef6d8c" stroke-width="4" />
      <path d="M86 170h6v42h-6zM72 184h36" stroke="#ef6d8c" stroke-width="5" stroke-linecap="round" />
      <path d="M72 196h26M72 206h22" stroke="#f0b7c4" stroke-width="5" stroke-linecap="round" />
      <circle cx="69" cy="175" r="6" fill="#8fc2ff" />
      <path d="M57 172c6-5 12-4 15 3" stroke="#ef6d8c" stroke-width="3" fill="none" stroke-linecap="round" />

      <path d="M235 156h54v12h-54zM236 226h52v12h-52zM242 292h42v10h-42z" fill="#ef6d8c" />
      <rect x="246" y="126" width="56" height="34" rx="5" fill="#ffd2dc" />
      <circle cx="291" cy="143" r="4" fill="#ffffff" />
      <path d="M252 172h18l5 16h-23zM253 198h32l5 16h-37z" fill="#ffdce4" />
      <path d="M248 242h10v38h-10zM262 248h8v32h-8zM274 250h9v30h-9z" fill="#dbe9ff" />
      <circle cx="263" cy="211" r="10" fill="#ffdce4" stroke="#ef6d8c" stroke-width="4" />
      <path d="M260 211h6M263 208v6" stroke="#ef6d8c" stroke-width="2.5" stroke-linecap="round" />
      <circle cx="281" cy="309" r="22" fill="none" stroke="#ef6d8c" stroke-width="9" />
      <path d="M270 289c5-9 12-14 16-14s11 5 16 14" stroke="#ef6d8c" stroke-width="7" stroke-linecap="round" fill="none" />
      <path d="M267 318h28" stroke="#ef6d8c" stroke-width="8" stroke-linecap="round" />

      <rect x="32" y="200" width="26" height="38" rx="10" fill="#ffffff" stroke="#ef6d8c" stroke-width="5" />
      <path d="M39 212c5-6 13-7 17 0" stroke="#ef6d8c" stroke-width="4" stroke-linecap="round" fill="none" />
      <path d="M43 216c0-6 6-10 10-10s10 4 10 10v5H43v-5Z" fill="#ef6d8c" />
      <path d="M49 216c-.4 7.2-1.2 11.7-4.6 15.4 4.7-1.8 8.7-5.2 11.8-10.2" fill="#ef6d8c" opacity="0.8" />

      <path
        d="M161 206c22 0 40 19 40 43v28c0 14-11 26-25 26h-30c-14 0-25-12-25-26v-28c0-24 18-43 40-43Z"
        fill="#ffffff"
      />
      <ellipse cx="146" cy="246" rx="6" ry="10" fill="#2d3440" />
      <ellipse cx="174" cy="246" rx="6" ry="10" fill="#2d3440" />
      <path d="M134 297c10 8 18 12 27 12 10 0 19-4 28-12" fill="#ffffff" />
      <path d="M146 289c7 5 15 8 23 8 8 0 15-3 23-8" stroke="#f5f6fb" stroke-width="6" stroke-linecap="round" />
    </svg>
  );
}

export function MissionPopcornArt() {
  return (
    <svg viewBox="0 0 160 140" class={styles.missionPopcornArt} aria-hidden="true">
      <path d="M56 35c0-10 8-18 18-18 7 0 12 3 15 9 2-3 7-5 12-5 9 0 16 7 16 16 0 1 0 3-.3 4 7 0 12 6 12 13 0 8-6 14-14 14H53c-7 0-13-6-13-13 0-8 6-14 14-14h2c0-2 0-4 0-5Z" fill="#ffffff" />
      <path d="M58 58h50l-8 56H66l-8-56Z" fill="#f0e9ff" />
      <path d="M73 58v56M93 58v56" stroke="#c1b6ff" stroke-width="7" stroke-linecap="round" />
      <path d="M83 77 98 92H68l15-15Z" fill="#ff7070" />
      <path d="M83 77 98 92V66Z" fill="#5a34f2" />
    </svg>
  );
}
