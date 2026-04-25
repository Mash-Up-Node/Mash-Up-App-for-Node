export type MePlatformResponseDto =
  | 'DESIGN'
  | 'ANDROID'
  | 'iOS'
  | 'WEB'
  | 'SPRING'
  | 'NODE';

export type MeGenerationStatusResponseDto = 'ACTIVE' | 'INACTIVE';

export type MeActivityRoleResponseDto = 'MEMBER' | 'LEADER' | 'STAFF';

export type MeActivityStatusResponseDto = 'ACTIVE' | 'INACTIVE';

export type AttendanceScoreStatusResponseDto = 'ATTENDED' | 'LATE' | 'ABSENT';

export type GetMeRequestDto = Record<string, never>;

export type GetMeResponseDto = {
  memberId: number;
  name: string;
  birthday: string | null;
  jobTitle: string | null;
  company: string | null;
  bio: string | null;
  region: string | null;
  socialLinks: Partial<
    Record<'instagram' | 'github' | 'behance' | 'linkedin' | 'tistory', string>
  >;
  currentGeneration: {
    id: number;
    number: number;
    status: MeGenerationStatusResponseDto;
  };
  activity: {
    platform: MePlatformResponseDto;
    role: MeActivityRoleResponseDto;
    status: MeActivityStatusResponseDto;
    joinedAt: string;
  };
  activityScore: number;
};

export type GetScoreHistoriesRequestDto = {
  generationNumber?: number;
};

export type ScoreHistoryItemResponseDto = {
  attendanceCheckpointId: number;
  seminarId: number;
  seminarTitle: string;
  roundNo: number;
  status: AttendanceScoreStatusResponseDto;
  scoreDelta: number;
  checkedAt: string | null;
};

export type GetScoreHistoriesResponseDto = {
  generation: {
    number: number;
  };
  items: ScoreHistoryItemResponseDto[];
};
