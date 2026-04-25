import type {
  GetMeResponseDto,
  GetScoreHistoriesResponseDto,
} from '../../features/mypage/api/contracts';

export const mypageMeMockResponse: GetMeResponseDto = {
  memberId: 1,
  name: '김매숑',
  birthday: '2000-06-30',
  jobTitle: 'Product Designer',
  company: 'Mash-Up Corp.',
  bio: '매쉬업에 뼈를 묻겠습니다! 노드팀 아자 아자!',
  region: '서울',
  socialLinks: {
    instagram: 'https://instagram.com/example',
    github: 'https://github.com/example',
    behance: 'https://behance.net/example',
    linkedin: 'https://linkedin.com/in/example',
    tistory: 'https://example.tistory.com',
  },
  currentGeneration: {
    id: 13,
    number: 13,
    status: 'ACTIVE',
  },
  activity: {
    platform: 'DESIGN',
    role: 'MEMBER',
    status: 'ACTIVE',
    joinedAt: '2025-03-01T00:00:00Z',
  },
  activityScore: 307.5,
};

export const mypageScoreHistoriesMockResponse: GetScoreHistoriesResponseDto = {
  generation: {
    number: 13,
  },
  items: [
    {
      attendanceCheckpointId: 101,
      seminarId: 10,
      seminarTitle: '기획 데이',
      roundNo: 1,
      status: 'ATTENDED',
      scoreDelta: 0,
      checkedAt: '2025-02-03T18:32:00Z',
    },
    {
      attendanceCheckpointId: 102,
      seminarId: 10,
      seminarTitle: '협업 세미나',
      roundNo: 2,
      status: 'ABSENT',
      scoreDelta: 0,
      checkedAt: null,
    },
    {
      attendanceCheckpointId: 103,
      seminarId: 10,
      seminarTitle: 'OT',
      roundNo: 3,
      status: 'LATE',
      scoreDelta: 0.5,
      checkedAt: '2025-02-03T20:01:00Z',
    },
  ],
};
