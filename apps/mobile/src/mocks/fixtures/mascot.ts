import type {
  GetMashongResponseDto,
  GetPopcornResponseDto,
  MissionResponseDto,
} from '../../features/mascot/api/contracts';

export type MascotMockState = {
  memberId: number;
  attendanceSeq: number;
  mashong: GetMashongResponseDto;
  popcorn: GetPopcornResponseDto;
  missions: MissionResponseDto[];
};

export function createMascotMockState(): MascotMockState {
  return {
    memberId: 1,
    attendanceSeq: 2,
    mashong: {
      id: 1,
      platform: 'NODE',
      level: 3,
      accumulatedPopcorn: 142,
      lastPopcorn: 358,
      goalPopcorn: 500,
    },
    popcorn: {
      memberId: 1,
      popcorn: 1,
    },
    missions: [
      {
        id: 1,
        missionType: 'DAILY_ATTENDANCE',
        isRepeated: true,
        title: '매숑이 4번 출석하기',
        reward: 2,
        currentScore: 4,
        goal: 4,
        isRewarded: 0,
      },
      {
        id: 2,
        missionType: 'DAILY_PLATFORM_ATTENDANCE',
        isRepeated: true,
        title: '내 플랫폼 전부 출석하기',
        reward: 2,
        currentScore: 1,
        goal: 8,
        isRewarded: 0,
      },
      {
        id: 3,
        missionType: 'PERSONAL_CARROT',
        isRepeated: false,
        title: '내 당근 40번 흔들기',
        reward: 2,
        currentScore: 6,
        goal: 40,
        isRewarded: 0,
      },
      {
        id: 4,
        missionType: 'PERSONAL_FEED',
        isRepeated: false,
        title: '매숑이 팝콘 10알 주기',
        reward: 3,
        currentScore: 3,
        goal: 10,
        isRewarded: 0,
      },
      {
        id: 5,
        missionType: 'TEAM_PLATFORM_CARROT',
        isRepeated: false,
        title: '내 플랫폼 당근 20000번 흔들기',
        reward: 40,
        currentScore: 0,
        goal: 20_000,
        isRewarded: 0,
      },
      {
        id: 6,
        missionType: 'TEAM_LEVEL_UP',
        isRepeated: false,
        title: '매숑이 레벨 4 달성하기',
        reward: 30,
        currentScore: 0,
        goal: 1,
        isRewarded: 0,
      },
    ],
  };
}

export const mascotMockState = createMascotMockState();
