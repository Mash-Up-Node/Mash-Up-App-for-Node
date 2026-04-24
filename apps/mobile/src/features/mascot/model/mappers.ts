import type {
  MascotMission,
  MascotMissionGroup,
  MascotMissionIcon,
  MascotMissionRewardPopup,
  MascotRoomTheme,
  MascotSnapshot,
  MascotVisitReward,
} from '../../../app/types';
import type {
  CheckAttendanceResponseDto,
  GetMashongResponseDto,
  GetMissionsResponseDto,
  GetPopcornResponseDto,
  MashongPlatform,
  MissionResponseDto,
  MissionTypeResponseDto,
} from '../api/contracts';

export const DEFAULT_MASCOT_PLATFORM = 'NODE' satisfies MashongPlatform;
export const DEFAULT_ATTENDANCE_SEQ = 2;

const MAX_LEVEL = 10;
const DAYS_TOGETHER = 55;

const levelLabels = [
  '',
  '새싹 매숑',
  '꼬마 매숑',
  '유치원 매숑',
  '초등학생 매숑',
  '중학생 매숑',
  '고등학생 매숑',
  '인턴 매숑',
  '주니어 매숑',
  '시니어 매숑',
  '리더 매숑',
] as const;

const platformView: Record<
  MashongPlatform,
  { label: string; theme: MascotRoomTheme }
> = {
  PRODUCT_DESIGN: { label: 'Product Design', theme: 'design' },
  ANDROID: { label: 'Android', theme: 'android' },
  IOS: { label: 'iOS', theme: 'ios' },
  WEB: { label: 'Web', theme: 'web' },
  SPRING: { label: 'Spring', theme: 'spring' },
  NODE: { label: 'Node', theme: 'node' },
};

const missionGroupMeta: Record<
  MascotMissionGroup['key'],
  Pick<MascotMissionGroup, 'title' | 'subtitle'>
> = {
  daily: {
    title: '매일 미션',
    subtitle: '매일 미션은 매일 밤 12시에 다시 시작돼요',
  },
  personal: {
    title: '개인 미션',
    subtitle: '',
  },
  team: {
    title: '팀 미션',
    subtitle: '',
  },
};

const missionViewByType: Record<
  MissionTypeResponseDto,
  { groupKey: MascotMissionGroup['key']; icon: MascotMissionIcon }
> = {
  DAILY_ATTENDANCE: { groupKey: 'daily', icon: 'attendance' },
  DAILY_PLATFORM_ATTENDANCE: { groupKey: 'daily', icon: 'fire' },
  PERSONAL_CARROT: { groupKey: 'personal', icon: 'carrot' },
  PERSONAL_FEED: { groupKey: 'personal', icon: 'popcorn' },
  TEAM_PLATFORM_CARROT: { groupKey: 'team', icon: 'carrot' },
  TEAM_LEVEL_UP: { groupKey: 'team', icon: 'target' },
};

const fallbackMashong: GetMashongResponseDto = {
  id: 1,
  platform: DEFAULT_MASCOT_PLATFORM,
  level: 3,
  accumulatedPopcorn: 142,
  lastPopcorn: 358,
  goalPopcorn: 500,
};

const fallbackPopcorn: GetPopcornResponseDto = {
  memberId: 1,
  popcorn: 1,
};

export function createFallbackMascotSnapshot() {
  return mapMascotSnapshot({
    mashong: fallbackMashong,
    popcorn: fallbackPopcorn,
    attendanceSeq: DEFAULT_ATTENDANCE_SEQ,
  });
}

export function createFallbackMissionGroups(): MascotMissionGroup[] {
  return createEmptyMissionGroups();
}

export function createEmptyMissionGroups(): MascotMissionGroup[] {
  return (['daily', 'personal', 'team'] as const).map((key) => ({
    key,
    ...missionGroupMeta[key],
    missions: [],
  }));
}

export function mapMascotSnapshot({
  mashong,
  popcorn,
  attendanceSeq,
}: {
  mashong: GetMashongResponseDto;
  popcorn: GetPopcornResponseDto;
  attendanceSeq: number;
}): MascotSnapshot {
  const platform = platformView[mashong.platform] ?? platformView.NODE;
  const progress =
    mashong.goalPopcorn > 0
      ? Math.min(1, mashong.accumulatedPopcorn / mashong.goalPopcorn)
      : 1;

  return {
    id: mashong.id,
    score: DAYS_TOGETHER,
    missionPopcornCount: popcorn.popcorn,
    platformLabel: platform.label,
    roomTheme: platform.theme,
    roomPeriod: 'morning',
    roomMood: 'idle',
    speech: '오늘 무슨 일을 볼까나?',
    level: mashong.level,
    maxLevel: MAX_LEVEL,
    levelLabel: levelLabels[mashong.level] ?? levelLabels[1],
    pointsLeft: mashong.level >= MAX_LEVEL ? 0 : mashong.lastPopcorn,
    progress: mashong.level >= MAX_LEVEL ? 1 : progress,
    popcornOwned: popcorn.popcorn,
    visitRewards: mapVisitRewards(attendanceSeq),
    idlePhrases: [
      { text: '오늘 무슨 일을 볼까나?', mood: 'idle' },
      { text: '열심히 앱 제작 중~', mood: 'working' },
      { text: '찌릿! 아이디어가 떠오른다!', mood: 'working' },
      { text: '여기 팝콘 하나요!', mood: 'feeding' },
      { text: '헉! 어디서 고소한 냄새가?!', mood: 'feeding' },
    ],
    feedPhrases: [
      { text: '냠냠 고마워!', mood: 'feeding' },
      { text: '아이 맛나~', mood: 'feeding' },
      { text: '꺼억~ 배부르당', mood: 'feeding' },
    ],
    missionPolicyLabel: '미션 정책 링크',
  };
}

export function mapMissionGroups(
  response: GetMissionsResponseDto,
): MascotMissionGroup[] {
  const grouped: Record<MascotMissionGroup['key'], MascotMission[]> = {
    daily: [],
    personal: [],
    team: [],
  };

  for (const mission of response.missions) {
    const view = missionViewByType[mission.missionType];

    if (!view) {
      continue;
    }

    grouped[view.groupKey].push(mapMission(mission, view.icon));
  }

  return (['daily', 'personal', 'team'] as const).map((key) => ({
    key,
    ...missionGroupMeta[key],
    missions: grouped[key],
  }));
}

export function createMissionRewardPopup(
  mission: MascotMission,
): MascotMissionRewardPopup {
  return {
    missionId: mission.id,
    title: `매숑이에게 먹일\n팝콘 ${mission.rewardCount}알을 획득하셨어요!`,
    description: `${mission.title} 미션을 달성했어요.`,
    rewardCount: mission.rewardCount,
    art: 'popcorn',
  };
}

export function mapAttendanceSnapshot(
  snapshot: MascotSnapshot,
  attendance: CheckAttendanceResponseDto,
): MascotSnapshot {
  return {
    ...snapshot,
    visitRewards: mapVisitRewards(attendance.attendanceSeq),
  };
}

function mapMission(
  mission: MissionResponseDto,
  icon: MascotMissionIcon,
): MascotMission {
  const isRewarded = mission.isRewarded === 1;
  const isClaimable = !isRewarded && mission.currentScore >= mission.goal;

  return {
    id: String(mission.id),
    title: mission.title,
    rewardCount: mission.reward,
    progress:
      mission.goal > 0 ? Math.min(1, mission.currentScore / mission.goal) : 0,
    icon,
    state: isRewarded ? 'completed' : isClaimable ? 'claimable' : 'active',
    completeLabel: isRewarded ? '완료' : undefined,
  };
}

function mapVisitRewards(attendanceSeq: number): MascotVisitReward[] {
  return [
    {
      id: 'visit-1',
      label: '출석',
      valueLabel: '',
      kind: 'attendance',
      done: attendanceSeq >= 1,
    },
    {
      id: 'visit-2',
      label: '출석',
      valueLabel: '',
      kind: 'attendance',
      done: attendanceSeq >= 2,
    },
    {
      id: 'visit-3',
      label: '1개',
      valueLabel: '',
      kind: 'popcorn',
      done: attendanceSeq >= 3,
    },
    {
      id: 'visit-4',
      label: '1개',
      valueLabel: '',
      kind: 'popcorn',
      done: attendanceSeq >= 4,
    },
  ];
}
