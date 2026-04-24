import { createUniqueId } from 'solid-js';
import type { MascotRoomMood, MascotRoomPeriod, MascotRoomTheme } from '../../app/types';
import * as styles from './MascotArt.css';

type MascotSceneArtProps = {
  theme: MascotRoomTheme;
  period: MascotRoomPeriod;
  mood: MascotRoomMood;
  class?: string;
};

type MascotRewardArtProps = {
  variant: 'popcorn' | 'trophy';
  class?: string;
};

const accentByTheme: Record<MascotRoomTheme, string> = {
  design: '#7C6BF1',
  ios: '#E45B7D',
  web: '#5C84EA',
  android: '#38B456',
  spring: '#2F9F92',
  node: '#F787A1',
};

const skyByPeriod: Record<MascotRoomPeriod, [string, string]> = {
  morning: ['#D9D4FF', '#AEDDFF'],
  afternoon: ['#D4D7FF', '#B6E3FF'],
  evening: ['#C8C2FF', '#A7C6FF'],
  'late-night': ['#B2B7D9', '#86ABD2'],
};

export function MascotSceneArt(props: MascotSceneArtProps) {
  const skyId = createUniqueId();
  const rugId = createUniqueId();
  const [skyStart, skyEnd] = skyByPeriod[props.period];
  const accent = accentByTheme[props.theme];

  return (
    <svg viewBox="0 0 360 420" class={props.class ?? styles.sceneArt} aria-hidden="true">
      <defs>
        <linearGradient id={skyId} x1="50%" x2="50%" y1="0%" y2="100%">
          <stop offset="0%" stop-color={skyStart} />
          <stop offset="100%" stop-color={skyEnd} />
        </linearGradient>
        <radialGradient id={rugId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#F14E79" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#D93D69" stop-opacity="0.82" />
        </radialGradient>
      </defs>

      <ellipse cx="182" cy="379" rx="148" ry="19" fill={`url(#${rugId})`} />

      <path
        d="M97 121c0-80 36-126 85-126s85 46 85 126v175H97V121Z"
        fill={`url(#${skyId})`}
        stroke="#F787A1"
        stroke-width="10"
      />
      <path d="M182 6v40" stroke="#E35B7E" stroke-width="4" stroke-linecap="round" />
      <path d="M156 30h52" stroke="#F56B8C" stroke-width="12" stroke-linecap="round" />
      <path d="M147 30 136 111" stroke="#E35B7E" stroke-width="4" stroke-linecap="round" />
      <path d="M217 30 228 111" stroke="#E35B7E" stroke-width="4" stroke-linecap="round" />
      <path
        d="M121 111c-24-20-67-10-76 25"
        stroke="#FFFFFF"
        stroke-opacity="0.76"
        stroke-width="14"
        stroke-linecap="round"
      />
      <path
        d="M230 112c23-18 64-8 73 22"
        stroke="#FFFFFF"
        stroke-opacity="0.76"
        stroke-width="14"
        stroke-linecap="round"
      />

      <rect x="43" y="184" width="36" height="42" rx="3" fill="#FFFFFF" stroke="#6B7180" stroke-width="4" />
      <rect x="50" y="192" width="22" height="26" fill={accent} opacity="0.92" />
      <path d="M56 205h10" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" />

      <rect x="46" y="300" width="68" height="33" rx="3" fill="#565D6C" />
      <rect x="55" y="286" width="50" height="16" rx="2" fill="#646D7E" />
      <rect x="60" y="269" width="14" height="18" rx="3" fill="#FFFFFF" />
      <rect x="60" y="260" width="14" height="10" rx="3" fill="#FFFFFF" />
      <rect x="82" y="268" width="15" height="19" rx="2" fill="#F7E0EA" />
      <circle cx="89.5" cy="263.5" r="4" fill="#FFD0DE" />
      <path d="M56 307h12M78 307h12" stroke="#CDD4E2" stroke-width="4" stroke-linecap="round" />

      <path d="M113 294h36" stroke="#F787A1" stroke-width="5" stroke-linecap="round" />
      <path d="M119 282h24" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" />
      <path d="M142 274c6 4 9 8 10 13" stroke="#6AC379" stroke-width="4" stroke-linecap="round" />
      <path d="M118 272c-3 7-2 12 3 16" stroke="#F66C8E" stroke-width="4" stroke-linecap="round" />

      <rect x="274" y="155" width="43" height="168" fill="#585F6E" />
      <rect x="279" y="165" width="33" height="18" fill="#FFB3C0" />
      <rect x="279" y="190" width="33" height="5" fill="#E45275" />
      <path d="M286 212h19M286 224h19" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
      <path d="M281 241h30M281 253h30" stroke="#C0C8D8" stroke-width="4" stroke-linecap="round" />
      <rect x="283" y="265" width="12" height="23" fill="#EEF2FA" />
      <rect x="298" y="265" width="10" height="23" fill="#EEF2FA" />
      <path d="M285 303h21M285 315h21" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
      <rect x="279" y="336" width="39" height="42" rx="20" fill="#F56B8C" />
      <ellipse cx="298.5" cy="357" rx="14" ry="6" fill="#FFFFFF" />
      <circle cx="318" cy="269" r="6" fill="#FFFFFF" />
      <circle cx="260" cy="307" r="9" fill="#CBE7FF" />

      <path d="M142 92c10-9 31-9 40 0" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="10" stroke-linecap="round" />
      <path d="M221 88c10-8 27-8 36 0" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="10" stroke-linecap="round" />
      <path d="M150 113c-8 10-11 18-11 31" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="10" stroke-linecap="round" />
      <path d="M234 139c6 9 8 16 8 26" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="10" stroke-linecap="round" />

      <MascotCharacter mood={props.mood} accent={accent} />
    </svg>
  );
}

function MascotCharacter(props: { mood: MascotRoomMood; accent: string }) {
  const isFeeding = props.mood === 'feeding';
  const isWorking = props.mood === 'working';
  const isTrophy = props.mood === 'trophy';

  return (
    <>
      <path
        d="M134 177c10-29 33-20 36 6l4 31-29 2-11-39Z"
        fill="#FFFFFF"
        stroke="#C7CCDC"
        stroke-width="5"
        stroke-linejoin="round"
      />
      <path
        d="M227 177c-10-29-33-20-36 6l-4 31 29 2 11-39Z"
        fill="#FFFFFF"
        stroke="#C7CCDC"
        stroke-width="5"
        stroke-linejoin="round"
      />
      <path
        d="M122 271c0-60 22-96 58-96 37 0 58 36 58 96 0 41-18 66-58 66s-58-25-58-66Z"
        fill="#FFFFFF"
      />

      {isFeeding ? (
        <>
          <path d="M160 262h14" stroke="#2C3037" stroke-width="5" stroke-linecap="round" />
          <path d="M190 264h14" stroke="#2C3037" stroke-width="5" stroke-linecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="168" cy="261" rx="7" ry="11" fill="#2C3037" />
          <ellipse cx="197" cy="261" rx="7" ry="11" fill="#2C3037" />
        </>
      )}

      <path d="M176 284c3-4 9-6 15-5" stroke="#2C3037" stroke-width="4" stroke-linecap="round" />
      <path d="M183 286c1 8 1 12-4 15" stroke="#2C3037" stroke-width="4" stroke-linecap="round" />
      <ellipse cx="153" cy="281" rx="8" ry="4.8" fill="#FFC2D2" />
      <ellipse cx="210" cy="281" rx="8" ry="4.8" fill="#FFC2D2" />
      <path
        d="M194 336c26-2 36-21 37-52v-11c21 4 31 24 33 52-14 10-34 17-58 17"
        fill="#B9B6EA"
      />
      <path
        d="M147 339c-21-1-30-16-30-38v-14c-13 7-19 21-21 41 12 8 31 13 51 11"
        fill="#FFFFFF"
      />

      {isWorking ? (
        <>
          <ellipse cx="184" cy="338" rx="50" ry="8" fill="rgba(66,75,94,0.08)" />
          <path d="M156 304h58l12 15h-82l12-15Z" fill="#272C3A" />
          <path d="M162 309h46v8h-46Z" fill="#434C62" />
          <path d="M183 309h11l5 5h-21l5-5Z" fill="#6535F6" />
        </>
      ) : null}

      {isFeeding ? (
        <>
          <ellipse cx="183" cy="342" rx="48" ry="8" fill="rgba(66,75,94,0.08)" />
          <path d="M161 303h40l10 20-9 21h-44l-3-20 6-21Z" fill="#FCE6A8" />
          <path d="M157 320h53" stroke="#FFF7D6" stroke-width="8" stroke-linecap="round" />
          <path d="M184 321 199 336H169l15-15Z" fill="#6535F6" />
          <path d="M184 321 199 336v-21Z" fill="#F4637D" />
        </>
      ) : null}

      {isTrophy ? (
        <>
          <ellipse cx="184" cy="338" rx="48" ry="8" fill="rgba(66,75,94,0.08)" />
          <path
            d="M164 299c0-8 7-14 15-14h10c8 0 15 6 15 14v3h8c0 10-8 18-18 18h-5v7h8v8h-24v-8h8v-7h-4c-10 0-18-8-18-18h5v-3Z"
            fill="#FFD25A"
          />
          <path d="M164 302h-6c0 7 6 12 12 12M204 302h6c0 7-6 12-12 12" stroke="#F5B300" stroke-width="3" stroke-linecap="round" />
        </>
      ) : null}

      {!isWorking && !isFeeding && !isTrophy ? (
        <ellipse cx="183" cy="342" rx="45" ry="8" fill="rgba(66,75,94,0.08)" />
      ) : null}

      <path d="M60 334c18 9 37 15 56 15" stroke="#D23F6D" stroke-width="4" stroke-linecap="round" opacity="0.42" />
      <path d="M259 338c15-4 31-10 43-17" stroke={props.accent} stroke-width="4" stroke-linecap="round" opacity="0.22" />
    </>
  );
}

export function MascotRewardArt(props: MascotRewardArtProps) {
  return (
    <svg viewBox="0 0 180 180" class={props.class ?? styles.rewardArt} aria-hidden="true">
      <path
        d="M57 43c8-22 28-16 30 4l4 22-24 2-10-28Z"
        fill="#FFFFFF"
        stroke="#C7CCDC"
        stroke-width="5"
        stroke-linejoin="round"
      />
      <path
        d="M124 43c-8-22-28-16-30 4l-4 22 24 2 10-28Z"
        fill="#FFFFFF"
        stroke="#C7CCDC"
        stroke-width="5"
        stroke-linejoin="round"
      />
      <path d="M49 102c3-28 17-49 41-49 26 0 42 21 42 49 0 19-11 34-42 34s-41-15-41-34Z" fill="#FFFFFF" />
      <ellipse cx="77" cy="95" rx="6" ry="9.2" fill="#2C3037" />
      <ellipse cx="103" cy="95" rx="6" ry="9.2" fill="#2C3037" />
      <path d="M70 74h14" stroke="#2C3037" stroke-width="4" stroke-linecap="round" />
      <path d="M89 111c4-4 9-5 14-4" stroke="#2C3037" stroke-width="4" stroke-linecap="round" />
      <path d="M109 131c18-2 25-15 26-36 13 3 20 13 24 27-10 8-27 15-46 16" fill="#B9B6EA" />

      {props.variant === 'trophy' ? (
        <>
          <ellipse cx="93" cy="136" rx="37" ry="7" fill="rgba(66,75,94,0.08)" />
          <path d="M62 112h52l10 13h-72l10-13Z" fill="#272C3A" />
          <path d="M68 116h40v7H68Z" fill="#434C62" />
          <path d="M86 116h9l4 5H82l4-5Z" fill="#6535F6" />
        </>
      ) : (
        <>
          <ellipse cx="101" cy="146" rx="40" ry="7" fill="rgba(66,75,94,0.08)" />
          <path d="M86 111h34l8 18-9 19H82l-2-19 6-18Z" fill="#FCE6A8" />
          <path d="M81 127h47" stroke="#FFF7D6" stroke-width="8" stroke-linecap="round" />
          <path d="M104 129 118 143H90l14-14Z" fill="#6535F6" />
          <path d="M104 129 118 143v-20Z" fill="#F4637D" />
          <circle cx="73" cy="104" r="5" fill="#FFFFFF" />
          <circle cx="135" cy="111" r="4" fill="#FFFFFF" />
        </>
      )}
    </svg>
  );
}

export function SurpriseMissionArt() {
  return (
    <svg viewBox="0 0 72 72" class={styles.surpriseArt} aria-hidden="true">
      <rect x="11" y="16" width="50" height="40" rx="10" fill="#272C3A" />
      <rect x="18" y="24" width="36" height="24" rx="7" fill="#434C62" />
      <path d="M28 19c0-4 3-7 8-7s8 3 8 7" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
      <path d="M29 28c0-5 3-8 7-8s7 3 7 8" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
      <path d="M24 56h24" stroke="#A99BFF" stroke-width="4" stroke-linecap="round" />
    </svg>
  );
}
