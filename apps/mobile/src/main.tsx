import '@fontsource/pretendard/400.css';
import '@fontsource/pretendard/500.css';
import '@fontsource/pretendard/600.css';
import '@fontsource/pretendard/700.css';
import { Capacitor } from '@capacitor/core';
import { render } from 'solid-js/web';
import { App } from './app/App';
import './shared/styles/global.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Root element not found');
}

async function startMswWorker() {
  const { worker } = await import('./mocks/browser');

  return worker.start({
    onUnhandledRequest: 'bypass',
  });
}

async function enableMocking() {
  if (import.meta.env.VITE_API_MODE === 'mock') {
    if (!Capacitor.isNativePlatform()) {
      return startMswWorker();
    }

    const { installNativeMockAdapter } = await import('./mocks/native');

    installNativeMockAdapter();

    return;
  }

  const apiMode = import.meta.env.VITE_API_MODE;
  const shouldEnableMsw =
    (!apiMode || apiMode === 'msw') &&
    (import.meta.env.VITE_ENABLE_MSW === 'true' ||
      (import.meta.env.DEV && import.meta.env.VITE_ENABLE_MSW !== 'false'));

  if (!shouldEnableMsw) {
    return;
  }

  return startMswWorker();
}

void enableMocking().then(() => {
  render(() => <App />, root);
});
