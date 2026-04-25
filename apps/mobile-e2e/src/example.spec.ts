import { test, expect, type Page } from '@playwright/test';

async function enterApp(page: Page) {
  await page.goto('/');

  await page.getByRole('button', { name: '네이버로 시작하기' }).click();
  await expect(page.getByRole('heading', { name: '회원가입' })).toBeVisible();
  await page.getByPlaceholder('NOABWOSN').fill('NOABWOSN');
  await page.getByRole('button', { name: '완료' }).click();

  await expect(page.getByText('1차 정기 세미나 - (OT)')).toBeVisible();
}

test('shows the login flow entry screen', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('h1')).toContainText('매쉬업 출첵앱에');
  await expect(page.locator('h1')).toContainText('오신 걸 환영해요');
  await expect(
    page.getByRole('button', { name: '네이버로 시작하기' }),
  ).toBeVisible();
});

test('redirects protected routes to login when unauthenticated', async ({
  page,
}) => {
  await page.goto('/mypage');

  await expect(
    page.getByRole('button', { name: '네이버로 시작하기' }),
  ).toBeVisible();
});

test('completes signup with an invite code', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: '네이버로 시작하기' }).click();
  await expect(page.getByRole('heading', { name: '회원가입' })).toBeVisible();
  await expect(page.getByText('가입코드를 입력해주세요')).toBeVisible();

  await page.getByPlaceholder('NOABWOSN').fill('QOETRYE');
  await page.getByRole('button', { name: '완료' }).click();
  await expect(page.getByText('가입코드가 일치하지 않아요.')).toBeVisible();

  await page.getByPlaceholder('NOABWOSN').fill('NOABWOSN');
  await page.getByRole('button', { name: '완료' }).click();
  await expect(page.getByText('1차 정기 세미나 - (OT)')).toBeVisible();
});

test('shows the seminar weekly card after entering the demo', async ({
  page,
}) => {
  await enterApp(page);

  await expect(page.getByText('1차 정기 세미나 - (OT)')).toBeVisible();
  await expect(page.getByText('홍길동님의 현재 출석현황이에요')).toBeVisible();
  await expect(page.getByText('상세 스케줄 보러가기')).toBeVisible();
});

test('opens the more page and carrot ranking flow', async ({ page }) => {
  await enterApp(page);

  await page.getByRole('button', { name: '메뉴 열기' }).click();

  await expect(page.getByText('더 보기')).toBeVisible();

  await page.getByRole('button', { name: '당근 흔들기' }).click();

  await expect(page.getByText('내 랭킹 85위')).toBeVisible();
  await expect(page.getByRole('button', { name: '플랫폼 팀' })).toBeVisible();
  await page.getByRole('button', { name: '도움말 보기' }).click();
  await expect(page.getByText('핸드폰을 쥐고 흔들면')).toBeVisible();
});

test('opens the birthday empty state page from more', async ({ page }) => {
  await enterApp(page);

  await page.getByRole('button', { name: '메뉴 열기' }).click();
  await page.getByRole('button', { name: '생일 축하' }).click();

  await expect(page.getByText('다가오는 생일이 없어요')).toBeVisible();
  await expect(page.getByText('축하받을 사람이 언제 나타날까..')).toBeVisible();
});

test('opens the mascot flow and mission page', async ({ page }) => {
  await enterApp(page);

  await page.getByRole('button', { name: '메뉴 열기' }).click();
  await page.getByRole('button', { name: '매숑이 키우기' }).click();

  await expect(
    page.getByText('하루에 4번 매숑이를 만나러 와주세요!'),
  ).toBeVisible();
  await page.getByRole('button', { name: '확인' }).click();

  await expect(page.getByText('유치원 매숑')).toBeVisible();
  await expect(page.getByText('55일째')).toBeVisible();
  await expect(page.getByRole('button', { name: /팝콘 먹이기/ })).toBeVisible();
  await page.getByRole('button', { name: '팝콘 먹이기' }).click();
  await expect(page.getByText('매숑이가 팝콘 1개를 냠냠했어요')).toBeVisible();

  await page.getByRole('button', { name: '미션 화면으로 이동' }).nth(1).click();

  await expect(page.getByRole('heading', { name: '매일 미션' })).toBeVisible();
  await expect(page.getByText('튀길 수 있는 팝콘이')).toBeVisible();
  await expect(page.getByText(/알 있어요!/)).toBeVisible();
  await expect(page.getByText('개인 미션')).toBeVisible();
  await expect(page.getByText('팀 미션')).toBeVisible();
});

test('opens and edits the mypage activity card flow', async ({ page }) => {
  await enterApp(page);

  await page.getByRole('button', { name: '마이페이지' }).click();

  await expect(page.getByText('활동 카드')).toBeVisible();
  await page.getByRole('button', { name: '13기 활동 카드 보기' }).click();

  await expect(page.getByRole('heading', { name: '활동 카드' })).toBeVisible();
  await page.getByRole('button', { name: '편집' }).click();

  await expect(page.getByRole('heading', { name: '활동 카드' })).toBeVisible();
  await page.getByRole('button', { name: /프로젝트 팀/ }).click();
  await page.getByRole('button', { name: /스태프/ }).click();

  await expect(
    page.getByRole('heading', { name: '활동 카드 편집' }),
  ).toBeVisible();
  await page.getByRole('button', { name: '저장' }).click();

  await expect(page.getByText('저장 완료!')).toBeVisible();
  await expect(page.getByText('Branding Team', { exact: true })).toBeVisible();
  await expect(page.getByText('Branding Team 부팀장')).toBeVisible();
});

test('opens a schedule detail from the all schedule list', async ({ page }) => {
  await enterApp(page);

  await page.getByRole('button', { name: '전체 일정' }).click();
  await page
    .getByRole('button', { name: /프로덕트 디자인팀 세미나/ })
    .first()
    .click();

  await expect(page.getByText('상세 스케줄')).toBeVisible();
  await expect(
    page.getByRole('heading', { name: '프로덕트 디자인팀 세미나' }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: '주소 복사하기' }),
  ).toBeVisible();
  await expect(page.getByText('공지')).toBeVisible();
});

test('returns to the weekly tab after opening a weekly schedule detail', async ({
  page,
}) => {
  await enterApp(page);

  await expect(
    page.getByRole('button', { name: '이번 주 일정' }),
  ).toBeVisible();
  await expect(page.getByText('1차 정기 세미나 - (OT)')).toBeVisible();

  await page.getByRole('button', { name: /1차 정기 세미나 - \(OT\)/ }).click();

  await expect(page.getByText('상세 스케줄')).toBeVisible();

  await page.getByRole('button', { name: '이전 화면으로 돌아가기' }).click();

  await expect(
    page.getByRole('button', { name: '이번 주 일정' }),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: '전체 일정' })).toBeVisible();
  await expect(page.getByText('1차 정기 세미나 - (OT)')).toBeVisible();
  await expect(page.getByText('2024년 5월')).toHaveCount(0);
});

test('opens platform attendance overview and member summary sheet', async ({
  page,
}) => {
  await enterApp(page);

  await page.getByRole('button', { name: /1차 정기 세미나 - \(OT\)/ }).click();

  await expect(page.getByText('상세 스케줄')).toBeVisible();
  await page.getByRole('button', { name: '플랫폼 출석현황 보러가기' }).click();

  await expect(
    page.getByRole('heading', { name: '플랫폼별 출석현황' }),
  ).toBeVisible();
  await expect(page.getByText('출석체크가 완료되었어요')).toBeVisible();

  await page.getByRole('button', { name: 'Android 출석현황 보기' }).click();

  await expect(
    page.getByRole('heading', { name: 'Android(20명)' }),
  ).toBeVisible();
  await page.getByRole('button', { name: '가길동 출석 정보 보기' }).click();

  await expect(page.getByText('활동 점수')).toBeVisible();
  await expect(page.getByText('307.5점')).toBeVisible();
  await expect(page.getByText('소개')).toBeVisible();
});
