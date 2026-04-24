import '@fontsource/pretendard/400.css';
import '@fontsource/pretendard/500.css';
import '@fontsource/pretendard/600.css';
import '@fontsource/pretendard/700.css';
import { render } from 'solid-js/web';
import { App } from './app/App';
import './shared/styles/global.css.ts';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Root element not found');
}

async function enableMocking() {
  const shouldEnableMocking =
    import.meta.env.VITE_ENABLE_MSW === 'true' ||
    (import.meta.env.DEV && import.meta.env.VITE_ENABLE_MSW !== 'false');

  if (!shouldEnableMocking) {
    return;
  }

  const { worker } = await import('./mocks/browser');

  return worker.start({
    onUnhandledRequest: 'bypass',
  });
}

void enableMocking().then(() => {
  render(() => <App />, root);
});
