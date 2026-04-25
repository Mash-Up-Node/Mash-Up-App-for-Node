export type DanggnPlatformResponseDto =
  | 'DESIGN'
  | 'ANDROID'
  | 'iOS'
  | 'WEB'
  | 'SPRING'
  | 'NODE';

export type DanggnRoundStatusResponseDto = 'IN_PROGRESS' | 'ENDED';

export type CreateDanggnShakeRequestDto = {
  roundId: number;
  shakeCount: number;
  isFever: boolean;
  sentAt: string;
};

export type CreateDanggnShakeResponseDto = {
  appliedScore: number;
  currentRoundScore: number;
  currentCrewScore: number;
  isFeverApplied: boolean;
};

export type CreateDanggnFeverRequestDto = {
  roundId: number;
};

export type CreateDanggnFeverResponseDto = {
  isFeverAllowed: boolean;
  remainingCooltime: number;
};

export type GetDanggnRoundsRequestDto = Record<string, never>;

export type DanggnRoundResponseDto = {
  roundId: number;
  roundNo: number;
  status: DanggnRoundStatusResponseDto;
  startedAt: string;
  endedAt: string;
};

export type GetDanggnRoundsResponseDto = DanggnRoundResponseDto[];

export type GetDanggnRoundRequestDto = {
  roundId: number;
};

export type DanggnCrewRankingResponseDto = {
  memberId: number;
  name: string;
  score: number;
};

export type DanggnPlatformRankingResponseDto = {
  platform: DanggnPlatformResponseDto;
  score: number;
};

export type GetDanggnRoundResponseDto = {
  serverTime: string;
  meta: {
    roundNo: number;
    startedAt: string;
    endedAt: string;
    myRank: number | null;
    myScore: number | null;
    myTeamRank: number | null;
    myTeamScore: number | null;
  };
  rankings: {
    crews: DanggnCrewRankingResponseDto[];
    platforms: DanggnPlatformRankingResponseDto[];
  };
};

export type DanggnRankingStreamEventResponseDto =
  | {
      type: 'SCORE_UPDATE';
      data: {
        memberId: number;
        score: number;
      };
    }
  | {
      type: 'PLATFORM_UPDATE';
      data: {
        platform: DanggnPlatformResponseDto;
        totalScore: number;
      };
    }
  | {
      type: 'BATCH_UPDATE';
      data: {
        crews: DanggnCrewRankingResponseDto[];
        platforms: DanggnPlatformRankingResponseDto[];
      };
    };
