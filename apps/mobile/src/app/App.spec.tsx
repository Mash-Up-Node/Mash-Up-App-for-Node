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

    expect(document.body.textContent).toContain('서버 스터디용 테스트');
    expect(document.body.textContent).toContain('모바일 웹');
    expect(document.body.textContent).toContain('로그인');
  });
});
