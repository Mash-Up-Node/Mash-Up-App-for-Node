import type { AttendancePlatformId } from '../types';

export const routes = {
  login: '/',
  naverCallback: '/auth/naver/callback',
  signup: '/signup',
  seminar: '/seminar',
  mypage: '/mypage',
  mypageCard: '/mypage/card',
  mypageCardEdit: '/mypage/card/edit',
  more: '/more',
  settings: '/settings',
  carrot: '/carrot',
  birthday: '/birthday',
  mascot: '/mascot',
  mascotMission: '/mascot/mission',
  scheduleDetail: (scheduleId: string) => `/seminar/${scheduleId}`,
  attendanceOverview: (scheduleId: string) =>
    `/seminar/${scheduleId}/attendance`,
  attendancePlatform: (scheduleId: string, platformId: AttendancePlatformId) =>
    `/seminar/${scheduleId}/attendance/${platformId}`,
} as const;

export const rootRoutePaths = [routes.seminar, routes.mypage] as const;

export function isRootRoute(pathname: string) {
  return rootRoutePaths.some((path) => pathname === path);
}

export function isBottomNavRoute(pathname: string) {
  return pathname === routes.seminar || pathname === routes.mypage;
}
