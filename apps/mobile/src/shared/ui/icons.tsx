import type { ActivityTone } from '../../app/types';
import carrotIcon from './assets/icon/carrot.svg';
import { faceIcon } from './icon-styles.css';

type IconProps = {
  class?: string;
};

export function StatusFace(props: { tone: ActivityTone }) {
  const fill =
    props.tone === 'miss'
      ? '#ff6b81'
      : props.tone === 'attend'
        ? '#2ed1a3'
        : '#5eb6ff';

  return (
    <svg viewBox="0 0 64 64" class={faceIcon} aria-hidden="true">
      <circle cx="32" cy="32" r="22" fill={fill} />
      <circle cx="24" cy="28" r="3" fill="#1f2430" />
      <circle cx="40" cy="28" r="3" fill="#1f2430" />
      <path
        d={props.tone === 'miss' ? 'M23 42c5-6 13-6 18 0' : 'M23 38c5 6 13 6 18 0'}
        stroke="#1f2430"
        stroke-width="4"
        stroke-linecap="round"
        fill="none"
      />
    </svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
      />
    </svg>
  );
}

export function IconMonitor(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="16"
        height="11"
        rx="3"
        stroke="currentColor"
        stroke-width="2.2"
        fill="none"
      />
      <path
        d="M12 15v5M8 20h8"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
      />
    </svg>
  );
}

export function IconGrid(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="7"
        height="7"
        rx="2"
        stroke="currentColor"
        stroke-width="2.2"
        fill="none"
      />
      <rect
        x="13"
        y="4"
        width="7"
        height="7"
        rx="2"
        stroke="currentColor"
        stroke-width="2.2"
        fill="none"
      />
      <rect
        x="4"
        y="13"
        width="7"
        height="7"
        rx="2"
        stroke="currentColor"
        stroke-width="2.2"
        fill="none"
      />
      <rect
        x="13"
        y="13"
        width="7"
        height="7"
        rx="2"
        stroke="currentColor"
        stroke-width="2.2"
        fill="none"
      />
    </svg>
  );
}

export function IconCamera(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M8 7.5l1.4-2h5.2l1.4 2H19a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5a2 2 0 0 1 2-2h3z"
        stroke="currentColor"
        stroke-width="2.1"
        stroke-linejoin="round"
        fill="none"
      />
      <circle cx="12" cy="13" r="3.5" stroke="currentColor" stroke-width="2.1" fill="none" />
    </svg>
  );
}

export function IconArrowLeft(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M15 5l-7 7 7 7"
        stroke="currentColor"
        stroke-width="2.4"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function IconCalendar(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <rect
        x="4"
        y="6"
        width="16"
        height="14"
        rx="3"
        stroke="currentColor"
        stroke-width="2.1"
        fill="none"
      />
      <path
        d="M8 4.5v4M16 4.5v4M4 10.5h16"
        stroke="currentColor"
        stroke-width="2.1"
        stroke-linecap="round"
      />
    </svg>
  );
}

export function IconCopy(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <rect
        x="9"
        y="7"
        width="10"
        height="12"
        rx="2.5"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
      />
      <path
        d="M7 15H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function IconBell(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M7 10a5 5 0 1 1 10 0v3.5l1.7 2.3a1 1 0 0 1-.8 1.6H6.1a1 1 0 0 1-.8-1.6L7 13.5V10z"
        fill="currentColor"
      />
      <path
        d="M10 18.3a2.2 2.2 0 0 0 4 0"
        stroke="#ffffff"
        stroke-width="1.8"
        stroke-linecap="round"
      />
    </svg>
  );
}

export function IconCake(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path d="M12 4c1.4 0 2.1 1.7 1.1 2.7-.5.5-.7 1-.7 1.6V9" stroke="#ef4ca7" stroke-width="2" stroke-linecap="round" fill="none" />
      <rect x="5" y="10" width="14" height="8" rx="2" fill="#cfd9f6" />
      <path d="M5 14h14" stroke="#9fb2df" stroke-width="2" />
      <path d="M8 10V8.5A1.5 1.5 0 0 1 9.5 7h5A1.5 1.5 0 0 1 16 8.5V10" fill="#f4f6ff" />
    </svg>
  );
}

export function IconCarrot(props: IconProps) {
  return <img src={carrotIcon} class={props.class} alt="" aria-hidden="true" />;
}

export function IconTarget(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="8"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
      />
      <circle
        cx="12"
        cy="12"
        r="4.5"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
      />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <path
        d="M14.4 9.6 20 4m-3.8 0H20v3.8"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function IconQuestion(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M9.8 9.6a2.4 2.4 0 1 1 4.1 1.8c-.8.8-1.5 1.3-1.5 2.3"
        stroke="#ffffff"
        stroke-width="1.9"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
      <circle cx="12" cy="16.9" r="1.1" fill="#ffffff" />
    </svg>
  );
}

export function IconMegaphone(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M5 10.8v2.5c0 .5.4.9.9.9H8l1.2 4.1c.2.7.8 1.1 1.5 1.1h.7c.5 0 .9-.4.9-.9V14l6.5 2.6c1 .4 2-.3 2-1.4V8.8c0-1.1-1.1-1.8-2-1.4L12.3 10V6.3c0-.5-.4-.9-.9-.9h-.7c-.7 0-1.3.4-1.5 1.1L8 10H5.9c-.5 0-.9.4-.9.8Z"
        fill="currentColor"
      />
      <path
        d="M18.3 8.3c1.2.8 1.9 2.1 1.9 3.7s-.7 3-1.9 3.7"
        fill="none"
        stroke="#ffffff"
        stroke-width="1.8"
        stroke-linecap="round"
      />
    </svg>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M7 10.5 12 15l5-4.5"
        stroke="currentColor"
        stroke-width="2.3"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function IconMascot(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path d="M7.2 6c.5-1.7 2.8-2.2 3.7-.4l.8 1.6-.5 2.7H8.3L7.2 6ZM16.8 6c-.5-1.7-2.8-2.2-3.7-.4l-.8 1.6.5 2.7h2.9L16.8 6Z" fill="currentColor" />
      <path d="M6.5 11.5c0-3 2.4-5.5 5.5-5.5s5.5 2.5 5.5 5.5v1.8c0 2.2-1.8 4-4 4H10.5c-2.2 0-4-1.8-4-4v-1.8Z" fill="currentColor" />
      <circle cx="10.1" cy="12.4" r="1" fill="#ffffff" />
      <circle cx="13.9" cy="12.4" r="1" fill="#ffffff" />
    </svg>
  );
}

export function IconUser(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2.2" fill="none" />
      <path
        d="M5 20c1.5-3.5 4.1-5.2 7-5.2S17.5 16.5 19 20"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        fill="none"
      />
    </svg>
  );
}

export function IconClock(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2.2" fill="none" />
      <path
        d="M12 8v5l-3 3"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function IconPin(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M12 20c4-5 6-8 6-11a6 6 0 1 0-12 0c0 3 2 6 6 11z"
        stroke="currentColor"
        stroke-width="2.2"
        fill="none"
        stroke-linejoin="round"
      />
      <circle cx="12" cy="9" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function IconGear(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M12 3.5l1.2 2.2 2.5.3.8 2.4 2.1 1.4-.8 2.4.8 2.4-2.1 1.4-.8 2.4-2.5.3L12 20.5l-1.2-2.2-2.5-.3-.8-2.4-2.1-1.4.8-2.4-.8-2.4 2.1-1.4.8-2.4 2.5-.3L12 3.5z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="3.2" fill="#ffffff" />
    </svg>
  );
}

export function IconCheckCircle(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="m8.3 12.4 2.4 2.5 5-5.4"
        stroke="#ffffff"
        stroke-width="2.3"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function IconBook(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M6 4.5h10.5A2.5 2.5 0 0 1 19 7v12H8A2 2 0 0 0 6 21V4.5Z"
        fill="currentColor"
      />
      <path
        d="M6 4.5v14A2.5 2.5 0 0 1 8.5 16H19"
        stroke="#ffffff"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
      <path d="M9.2 8.2h5.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
      <path d="M9.2 11.3h4.4" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
    </svg>
  );
}

export function IconFlowerMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <circle cx="9" cy="9" r="3.1" fill="currentColor" />
      <circle cx="15" cy="9" r="3.1" fill="currentColor" />
      <circle cx="9" cy="15" r="3.1" fill="currentColor" />
      <circle cx="15" cy="15" r="3.1" fill="currentColor" />
      <circle cx="12" cy="12" r="2.2" fill="#ffffff" />
    </svg>
  );
}

export function IconFire(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path
        d="M14.7 4.8c.7 2.6-.6 4.2-2 5.8-1.6 1.8-1.8 3-1.8 4.1 0 2.2 1.6 4 3.8 4 2.5 0 4.3-1.9 4.3-4.4 0-1.8-.8-3.4-2.1-5.2-.9-1.2-1.7-2.3-2.2-4.3Z"
        fill="currentColor"
      />
      <path
        d="M9.9 10.2c-2.6 1.6-4 3.7-4 6.2 0 2.7 2.2 4.6 5 4.6 1.6 0 2.9-.5 3.9-1.5-2.8-.2-4.9-2.4-4.9-5.2 0-1.3.3-2.4 0-4.1Z"
        fill="currentColor"
        opacity="0.55"
      />
    </svg>
  );
}

export function IconPopcorn(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" class={props.class} aria-hidden="true">
      <path d="M7.3 9.3c-.8 0-1.5-.6-1.5-1.4 0-.9.7-1.6 1.6-1.6.2-1 1-1.8 2.1-1.8.6 0 1.2.2 1.6.7.5-.6 1.2-1 2.1-1 .9 0 1.8.5 2.2 1.3.2-.1.5-.2.8-.2 1 0 1.9.8 1.9 1.9 0 .2 0 .4-.1.6.7.2 1.1.8 1.1 1.6 0 .9-.7 1.6-1.6 1.6H7.3Z" fill="#ffffff" />
      <path d="M7.4 10h9.2l-1 8H8.4l-1-8Z" fill="currentColor" />
      <path d="M10.5 10v8M13.5 10v8" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" />
      <path d="M12 12.5 14.7 15H9.3l2.7-2.5Z" fill="#ff6a6a" />
      <path d="M12 12.5 14.7 15v-3.3Z" fill="#5933e9" />
    </svg>
  );
}
