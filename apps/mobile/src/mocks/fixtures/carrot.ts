import type {
  DanggnRoundResponseDto,
  GetDanggnRoundResponseDto,
} from '../../features/carrot/api/contracts';

export const danggnRoundsMockResponse: DanggnRoundResponseDto[] = [
  {
    roundId: 56,
    roundNo: 56,
    status: 'IN_PROGRESS',
    startedAt: '2026-04-17T10:00:00Z',
    endedAt: '2026-05-01T10:10:00Z',
  },
  {
    roundId: 55,
    roundNo: 55,
    status: 'ENDED',
    startedAt: '2026-04-03T10:00:00Z',
    endedAt: '2026-04-17T10:10:00Z',
  },
];

export const danggnRoundMockState: GetDanggnRoundResponseDto = {
  serverTime: '2026-04-18T10:05:00Z',
  meta: {
    roundNo: 56,
    startedAt: '2026-04-17T10:00:00Z',
    endedAt: '2026-05-01T10:10:00Z',
    myRank: 85,
    myScore: 5_000_000_000,
    myTeamRank: 1,
    myTeamScore: 5_000_000_000,
  },
  rankings: {
    crews: [
      { memberId: 101, name: '김매송', score: 1_000_000_000_000 },
      { memberId: 102, name: '박매송', score: 90_000_000_000 },
      { memberId: 103, name: '이매송', score: 60_000_000_000 },
      { memberId: 104, name: '정매송', score: 20_000_000_000 },
      { memberId: 105, name: '손매송', score: 4_000_000_000 },
      { memberId: 106, name: '호매송', score: 2_000_000_000 },
      { memberId: 107, name: '배매송', score: 1_000_000_000 },
      { memberId: 108, name: '류매송', score: 800_000_000 },
      { memberId: 109, name: '임매송', score: 700_000_000 },
      { memberId: 110, name: '한매송', score: 30_000_000 },
      { memberId: 111, name: '매송이', score: 8_000_000 },
    ],
    platforms: [
      { platform: 'DESIGN', score: 1_000_000_000_000 },
      { platform: 'SPRING', score: 40_000_000 },
      { platform: 'iOS', score: 2_000_000 },
      { platform: 'WEB', score: 80_000 },
      { platform: 'NODE', score: 50_000 },
      { platform: 'ANDROID', score: 40_000 },
    ],
  },
};
