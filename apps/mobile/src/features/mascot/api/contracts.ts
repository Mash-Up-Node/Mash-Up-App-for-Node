export type ApiEnvelope<TData> = {
  data: TData;
};

export type ApiErrorCode =
  | 'UNAUTHORIZED'
  | 'MEMBER_NOT_FOUND'
  | 'MASHONG_NOT_FOUND'
  | 'REWARDS_ALREADY_RECEIVRD';

export type ApiErrorBody = {
  code: ApiErrorCode;
  message: string;
};

export type MashongPlatformDto =
  | 'PRODUCT_DESIGN'
  | 'ANDROID'
  | 'IOS'
  | 'WEB'
  | 'SPRING'
  | 'NODE';

export type MashongDto = {
  id: number;
  platform: MashongPlatformDto;
  level: number;
  accumulatedPopcorn: number;
  lastPopcorn: number;
  goalPopcorn: number;
};

export type AttendanceDto = {
  memberId: number;
  isChecked: boolean;
  attendanceSeq: number;
};

export type PopcornDto = {
  memberId: number;
  popcorn: number;
};

export type MissionTypeDto =
  | 'DAILY_ATTENDANCE'
  | 'DAILY_PLATFORM_ATTENDANCE'
  | 'PERSONAL_CARROT'
  | 'PERSONAL_FEED'
  | 'TEAM_PLATFORM_CARROT'
  | 'TEAM_LEVEL_UP';

export type MissionDto = {
  id: number;
  missionType: MissionTypeDto;
  isRepeated: boolean;
  title: string;
  reward: number;
  currentScore: number;
  goal: number;
  isRewarded: number;
};

export type MissionsDto = {
  missions: MissionDto[];
};
