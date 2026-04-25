import { render } from 'solid-js/web';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('App', () => {
  it('renders the login screen by default', () => {
    const host = document.createElement('div');
    document.body.append(host);

    render(() => <App />, host);

    expect(document.body.textContent).toContain('매쉬업 출첵앱에');
    expect(document.body.textContent).toContain('오신 걸 환영해요');
    expect(document.body.textContent).toContain('네이버로 시작하기');
  });
});
