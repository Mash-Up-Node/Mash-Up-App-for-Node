export type ApiResponseDto<TData> = {
  data: TData;
};

export type ApiErrorCode =
  | 'UNAUTHORIZED'
  | 'MEMBER_NOT_FOUND'
  | 'MASHONG_NOT_FOUND'
  | 'REWARDS_ALREADY_RECEIVRD';

export type ApiErrorResponseDto = {
  code: ApiErrorCode;
  message: string;
};

export type MashongPlatform =
  | 'PRODUCT_DESIGN'
  | 'ANDROID'
  | 'IOS'
  | 'WEB'
  | 'SPRING'
  | 'NODE';

export type GetMashongRequestDto = {
  platform: MashongPlatform;
};

export type GetMashongResponseDto = {
  id: number;
  platform: MashongPlatform;
  level: number;
  accumulatedPopcorn: number;
  lastPopcorn: number;
  goalPopcorn: number;
};

export type CheckAttendanceResponseDto = {
  memberId: number;
  isChecked: boolean;
  attendanceSeq: number;
};

export type CheckAttendanceRequestDto = Record<string, never>;

export type GetPopcornRequestDto = {
  mashongId: number;
};

export type GetPopcornResponseDto = {
  memberId: number;
  popcorn: number;
};

export type FeedPopcornRequestDto = {
  mashongId: number;
  popcorn: number;
};

export type FeedPopcornResponseDto = Record<string, never>;

export type MissionTypeResponseDto =
  | 'DAILY_ATTENDANCE'
  | 'DAILY_PLATFORM_ATTENDANCE'
  | 'PERSONAL_CARROT'
  | 'PERSONAL_FEED'
  | 'TEAM_PLATFORM_CARROT'
  | 'TEAM_LEVEL_UP';

export type MissionResponseDto = {
  id: number;
  missionType: MissionTypeResponseDto;
  isRepeated: boolean;
  title: string;
  reward: number;
  currentScore: number;
  goal: number;
  isRewarded: 0 | 1;
};

export type GetMissionsRequestDto = Record<string, never>;

export type GetMissionsResponseDto = {
  missions: MissionResponseDto[];
};

export type ClaimMissionRequestDto = {
  missionId: number;
};

export type ClaimMissionResponseDto = Record<string, never>;
