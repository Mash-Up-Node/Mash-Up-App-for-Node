import type {
  GetAttendancePlatformMembersResponseDto,
  GetAttendancePlatformsResponseDto,
  GetSeminarDetailResponseDto,
  GetSeminarsResponseDto,
  GetWeeklySeminarResponseDto,
  SeminarPlatformResponseDto,
} from '../../features/seminar/api/contracts';

const seminarNotice =
  '여러분 이번 디자인 세미나는 오프라인으로 진행합니다!! 소영,현주,우진이 준비한 디자인 시스템에 대한 발표가 있습니다🔥 3분 발표 준비해주세요! 🧑🏻‍💻준비물: 개인 노트북 필수 지참!';

export const weeklySeminarMockResponse: GetWeeklySeminarResponseDto = {
  serverTime: '2026-03-15T00:30:00Z',
  generation: {
    id: 16,
    number: 16,
  },
  daysUntilNextSeminar: 12,
  thisWeekSeminar: {
    seminarId: 10,
    badge: {
      type: 'SEMINAR',
      label: 'Semina',
    },
    title: '1차 정기 세미나 - (OT)',
    startsAt: '2026-03-27T06:00:00Z',
    endsAt: '2026-03-27T22:00:00Z',
    locationName: '중각 문화마을',
    notice: seminarNotice,
    attendance: {
      phase: 'COMPLETED',
      viewerName: '홍길동',
      records: [
        {
          checkpointId: 101,
          label: '1부',
          status: 'ATTENDED',
          checkedAt: '2026-03-27T06:32:00Z',
        },
        {
          checkpointId: 102,
          label: '2부',
          status: 'ATTENDED',
          checkedAt: '2026-03-27T07:32:00Z',
        },
        {
          checkpointId: 103,
          label: '최종',
          status: 'ATTENDED',
          checkedAt: '2026-03-27T08:32:00Z',
        },
      ],
    },
  },
};

export const seminarsMockResponse: GetSeminarsResponseDto = {
  generation: {
    id: 16,
    number: 16,
  },
  months: [
    {
      year: 2024,
      month: 5,
      items: [
        {
          seminarId: 21,
          date: '2024-05-18',
          weekday: 'SAT',
          title: '프로덕트 디자인팀 세미나',
          startsAt: '2024-05-18T06:00:00Z',
          endsAt: '2024-05-18T22:00:00Z',
          locationName: '디스코드',
          isHighlighted: true,
        },
        {
          seminarId: 22,
          date: '2024-05-18',
          weekday: 'SAT',
          title: '프로덕트 디자인팀 세미나',
          startsAt: '2024-05-18T06:00:00Z',
          endsAt: '2024-05-18T22:00:00Z',
          locationName: '디스코드',
          isHighlighted: true,
        },
        {
          seminarId: 23,
          date: '2024-05-25',
          weekday: 'SAT',
          title: '프로덕트 디자인팀 세미나',
          startsAt: null,
          endsAt: null,
          locationName: null,
        },
        {
          seminarId: 24,
          date: '2024-05-25',
          weekday: 'SAT',
          title: '프로덕트 디자인팀 세미나',
          startsAt: null,
          endsAt: null,
          locationName: '오프라인',
        },
      ],
    },
    {
      year: 2024,
      month: 6,
      items: [25, 26, 27, 28].map((seminarId) => ({
        seminarId,
        date: '2024-06-18',
        weekday: 'SAT' as const,
        title: '프로덕트 디자인팀 세미나',
        startsAt: '2024-06-18T06:00:00Z',
        endsAt: '2024-06-18T22:00:00Z',
        locationName: '디스코드',
      })),
    },
  ],
};

export const seminarDetailsMockResponse: Record<
  string,
  GetSeminarDetailResponseDto
> = {
  '10': {
    seminarId: 10,
    title: '1차 정기 세미나',
    date: '2026-03-27',
    startsAt: '2026-03-27T06:00:00Z',
    endsAt: '2026-03-27T22:00:00Z',
    location: {
      name: '중각 문화마을',
      address: '서울특별시 봉천구 00동 131-6번지',
      latitude: 37.5701,
      longitude: 126.983,
      mapImageUrl: null,
    },
    notice: seminarNotice,
    programSections: [
      {
        sectionNo: 1,
        title: '1부',
        startsAt: '2026-03-27T02:00:00Z',
        endsAt: '2026-03-27T05:00:00Z',
        items: [
          {
            order: 1,
            title: '안드로이드 팀 세미나',
            description: 'Android Crew',
            startsAt: '2026-03-27T02:00:00Z',
          },
          {
            order: 2,
            title: '안드로이드 팀 세미나',
            description: '일반 본문 텍스트 스타일입니다.',
            startsAt: '2026-03-27T02:30:00Z',
          },
        ],
      },
      {
        sectionNo: 2,
        title: '2부',
        startsAt: '2026-03-27T05:00:00Z',
        endsAt: '2026-03-27T08:00:00Z',
        items: [
          {
            order: 1,
            title: '프로덕트 협업 세션',
            description: '플랫폼별 아이디어를 공유해요.',
            startsAt: '2026-03-27T05:20:00Z',
          },
        ],
      },
    ],
    attendanceAvailable: true,
  },
  '21': {
    seminarId: 21,
    title: '프로덕트 디자인팀 세미나',
    date: '2024-05-18',
    startsAt: '2024-05-18T06:00:00Z',
    endsAt: '2024-05-18T22:00:00Z',
    location: {
      name: '중각 문화마을',
      address: '서울특별시 봉천구 00동 131-6번지',
      latitude: 37.5701,
      longitude: 126.983,
      mapImageUrl: null,
    },
    notice: seminarNotice,
    programSections: [],
    attendanceAvailable: true,
  },
};

for (const seminarId of [22, 23, 24, 25, 26, 27, 28]) {
  const isJuneSeminar = seminarId >= 25;
  const date = isJuneSeminar ? '2024-06-18' : '2024-05-18';

  seminarDetailsMockResponse[String(seminarId)] = {
    ...seminarDetailsMockResponse['21'],
    seminarId,
    date,
    startsAt: `${date}T06:00:00Z`,
    endsAt: `${date}T22:00:00Z`,
  };
}

const attendancePlatforms = [
  {
    platformId: 'product-design',
    platform: 'DESIGN',
    label: 'Product Design',
  },
  { platformId: 'android', platform: 'ANDROID', label: 'Android' },
  { platformId: 'ios', platform: 'iOS', label: 'iOS' },
  { platformId: 'web', platform: 'WEB', label: 'Web' },
  { platformId: 'spring', platform: 'SPRING', label: 'Spring' },
  { platformId: 'node', platform: 'NODE', label: 'Node' },
] satisfies Array<{
  platformId: string;
  platform: SeminarPlatformResponseDto;
  label: string;
}>;

export const attendancePlatformsMockResponse: GetAttendancePlatformsResponseDto =
  {
    seminarId: 10,
    title: '1차 정기 세미나 - (OT)',
    attendancePhase: 'COMPLETED',
    banner: {
      tone: 'success',
      message: '출석체크가 완료되었어요',
    },
    checkpoints: [
      { checkpointId: 101, label: '1부', order: 1 },
      { checkpointId: 102, label: '2부', order: 2 },
      { checkpointId: 103, label: '최종', order: 3 },
    ],
    platforms: attendancePlatforms.map((platform) => ({
      ...platform,
      memberCount: 20,
      summary: {
        total: 19,
        attended: 12,
        late: 1,
        absent: 1,
      },
    })),
  };

const memberProfile = {
  birthday: '1996-03-05',
  jobTitle: 'Product Designer',
  company: 'Mash-Up Corp.',
  bio: '매쉬업에 뼈를 묻겠습니다!! 브랜딩팀 아자! 아자!',
  socialLinks: {
    github: 'https://github.com/example',
    linkedin: 'https://linkedin.com/in/example',
    behance: 'https://behance.net/example',
  },
  activityScore: 307.5,
};

export const attendancePlatformMembersMockResponse: Record<
  string,
  GetAttendancePlatformMembersResponseDto
> = Object.fromEntries(
  attendancePlatforms.map((platform) => [
    platform.platformId,
    {
      seminarId: 10,
      platform: platform.platform,
      label: platform.label,
      memberCount: 20,
      checkpoints: attendancePlatformsMockResponse.checkpoints,
      members: [
        {
          memberId: 1,
          name: '가길동',
          profile: memberProfile,
          activityCard: {
            generationNumber: 13,
            platform: 'DESIGN',
            role: 'MEMBER',
            status: 'ACTIVE',
          },
          records: [
            {
              checkpointId: 101,
              label: '1부',
              status: 'ATTENDED',
              checkedAt: '2026-03-27T04:30:00Z',
            },
            {
              checkpointId: 102,
              label: '2부',
              status: 'PENDING',
              checkedAt: null,
            },
            {
              checkpointId: 103,
              label: '최종',
              status: 'PENDING',
              checkedAt: null,
            },
          ],
        },
        {
          memberId: 2,
          name: '나길동',
          profile: {
            ...memberProfile,
            birthday: null,
            bio: null,
            socialLinks: {},
          },
          activityCard: {
            generationNumber: 13,
            platform: 'ANDROID',
            role: 'MEMBER',
            status: 'ACTIVE',
          },
          records: [
            {
              checkpointId: 101,
              label: '1부',
              status: 'LATE',
              checkedAt: '2026-03-27T04:45:00Z',
            },
            {
              checkpointId: 102,
              label: '2부',
              status: 'ATTENDED',
              checkedAt: '2026-03-27T05:00:00Z',
            },
            {
              checkpointId: 103,
              label: '최종',
              status: 'LATE',
              checkedAt: null,
            },
          ],
        },
        {
          memberId: 3,
          name: '다길동',
          profile: {
            ...memberProfile,
            birthday: null,
            bio: null,
            socialLinks: {},
          },
          activityCard: {
            generationNumber: 13,
            platform: 'iOS',
            role: 'MEMBER',
            status: 'ACTIVE',
          },
          records: [
            {
              checkpointId: 101,
              label: '1부',
              status: 'ABSENT',
              checkedAt: null,
            },
            {
              checkpointId: 102,
              label: '2부',
              status: 'PENDING',
              checkedAt: null,
            },
            {
              checkpointId: 103,
              label: '최종',
              status: 'PENDING',
              checkedAt: null,
            },
          ],
        },
        ...['라길동', '마길동', '사길동', '아길동'].map((name, index) => ({
          memberId: index + 4,
          name,
          profile: {
            ...memberProfile,
            birthday: null,
            bio: null,
            socialLinks: {},
          },
          activityCard: {
            generationNumber: 13,
            platform: platform.platform,
            role: 'MEMBER',
            status: 'ACTIVE' as const,
          },
          records: attendancePlatformsMockResponse.checkpoints.map(
            (checkpoint) => ({
              checkpointId: checkpoint.checkpointId,
              label: checkpoint.label,
              status: 'PENDING' as const,
              checkedAt: null,
            }),
          ),
        })),
      ],
    },
  ]),
) as Record<string, GetAttendancePlatformMembersResponseDto>;
