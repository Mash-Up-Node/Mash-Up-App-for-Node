import type {
  ActivityEntry,
  ActivityCardSnapshot,
  AttendanceCheckpoint,
  AttendanceOverviewSnapshot,
  AttendanceOverviewStatus,
  AttendancePlatformDetail,
  AttendancePlatformId,
  MyPageSnapshot,
  BirthdayPerson,
  CarrotRankingSnapshot,
  MascotMissionGroup,
  MascotSnapshot,
  MoreMenuItem,
  ProfileIntro,
  ScheduleDetail,
  ScheduleGroup,
  WeeklyScheduleCard,
} from '../../app/types';

export const defaultScheduleId = 'regular-seminar';

export const weeklyScheduleVariants: Record<string, WeeklyScheduleCard | null> = {
  free: null,
  attending: {
    id: 'regular-seminar',
    badgeLabel: 'Semina',
    badgeTone: 'sky',
    title: '1차 정기 세미나 - (OT)',
    dateLabel: '3월 27일',
    timeLabel: '오후 3:00 - 오전 7:00',
    locationLabel: '중각 문화마을',
    panel: {
      kind: 'attendance',
      message: '홍길동님의 현재 출석현황이에요',
      steps: [
        {
          stageLabel: '1부',
          statusLabel: '출석',
          timeLabel: '오후 3:32',
          tone: 'attend',
        },
        {
          stageLabel: '2부',
          statusLabel: '출석',
          timeLabel: '오후 3:32',
          tone: 'attend',
        },
        {
          stageLabel: '최종',
          statusLabel: '출석 완료!',
          timeLabel: '',
          tone: 'attend',
        },
      ],
    },
    ctaLabel: '상세 스케줄 보러가기',
  },
  waiting: {
    id: 'regular-seminar',
    badgeLabel: 'Semina',
    badgeTone: 'sky',
    title: '1차 정기 세미나 - (OT)',
    dateLabel: '3월 27일',
    timeLabel: '오후 3:00 - 오전 7:00',
    locationLabel: '중각 문화마을',
    panel: {
      kind: 'placeholder',
      placeholder: {
        variant: 'waiting',
        title: '홍길동님의',
        subtitle: '출석을 기다리고 있어요!',
      },
    },
    ctaLabel: '상세 스케줄 보러가기',
  },
  preparing: {
    id: 'regular-seminar',
    badgeLabel: 'Semina',
    badgeTone: 'sky',
    title: '1차 정기 세미나 - (OT)',
    dateLabel: '3월 27일',
    timeLabel: '-',
    locationLabel: '-',
    panel: {
      kind: 'placeholder',
      placeholder: {
        variant: 'preparing',
        title: '열심히 일정을 준비하고 있어요',
        subtitle: '조금만 기다려 주세요!',
      },
    },
    ctaLabel: '상세 스케줄 보러가기',
  },
  late: {
    id: 'regular-seminar',
    badgeLabel: 'Semina',
    badgeTone: 'sky',
    title: '1차 정기 세미나 - (OT)',
    dateLabel: '3월 27일',
    timeLabel: '오후 3:00 - 오전 7:00',
    locationLabel: '중각 문화마을',
    panel: {
      kind: 'attendance',
      message: '홍길동님의 현재 출석현황이에요',
      steps: [
        {
          stageLabel: '1부',
          statusLabel: '지각',
          timeLabel: '오후 3:32',
          tone: 'late',
        },
        {
          stageLabel: '2부',
          statusLabel: '출석',
          timeLabel: '오후 4:32',
          tone: 'attend',
        },
        {
          stageLabel: '최종',
          statusLabel: '지각이에요..',
          timeLabel: '',
          tone: 'late',
        },
      ],
    },
    ctaLabel: '상세 스케줄 보러가기',
  },
  absent: {
    id: 'regular-seminar',
    badgeLabel: 'Semina',
    badgeTone: 'sky',
    title: '1차 정기 세미나 - (OT)',
    dateLabel: '3월 27일',
    timeLabel: '오후 3:00 - 오전 7:00',
    locationLabel: '중각 문화마을',
    panel: {
      kind: 'attendance',
      message: '홍길동님의 현재 출석현황이에요',
      steps: [
        {
          stageLabel: '1부',
          statusLabel: '결석',
          timeLabel: '오후 3:32',
          tone: 'absent',
        },
        {
          stageLabel: '2부',
          statusLabel: '결석',
          timeLabel: '오후 3:32',
          tone: 'absent',
        },
        {
          stageLabel: '최종',
          statusLabel: '결석이에요..',
          timeLabel: '',
          tone: 'absent',
        },
      ],
    },
    ctaLabel: '상세 스케줄 보러가기',
  },
  partial: {
    id: 'regular-seminar',
    badgeLabel: 'Semina',
    badgeTone: 'sky',
    title: '1차 정기 세미나 - (OT)',
    dateLabel: '3월 27일',
    timeLabel: '오후 3:00 - 오전 7:00',
    locationLabel: '중각 문화마을',
    panel: {
      kind: 'attendance',
      message: '홍길동님의 현재 출석현황이에요',
      steps: [
        {
          stageLabel: '1부',
          statusLabel: '출석',
          timeLabel: '오후 3:32',
          tone: 'attend',
        },
        {
          stageLabel: '2부',
          statusLabel: '-',
          timeLabel: '-',
          tone: 'inactive',
        },
        {
          stageLabel: '최종',
          statusLabel: '-',
          timeLabel: '-',
          tone: 'inactive',
        },
      ],
    },
    ctaLabel: '상세 스케줄 보러가기',
  },
  designNotice: {
    id: 'design-team-first-seminar',
    badgeLabel: 'Design',
    badgeTone: 'violet',
    title: '프디팀 1차 세미나',
    dateLabel: '3월 27일',
    timeLabel: '-',
    locationLabel: '-',
    panel: {
      kind: 'notice',
      title: '공지',
      emptyLabel: '공지 없어요!',
    },
  },
  hackathon: {
    id: 'hackathon',
    badgeLabel: 'Semina',
    badgeTone: 'sky',
    title: '해커톤',
    dateLabel: '3월 27일 ~ 3월 28일',
    timeLabel: '오후 3:00 - 오전 7:00',
    locationLabel: '중각 문화마을',
    panel: {
      kind: 'attendance',
      message: '홍길동님의 현재 출석현황이에요',
      steps: [
        {
          stageLabel: '1부',
          statusLabel: '출석',
          timeLabel: '오후 3:32',
          tone: 'attend',
        },
        {
          stageLabel: '2부',
          statusLabel: '출석',
          timeLabel: '오후 3:32',
          tone: 'attend',
        },
        {
          stageLabel: '최종',
          statusLabel: '출석 완료!',
          timeLabel: '',
          tone: 'attend',
        },
      ],
    },
    ctaLabel: '상세 스케줄 보러가기',
  },
};

export const weeklySchedule = weeklyScheduleVariants.attending;

export const scheduleGroups: ScheduleGroup[] = [
  {
    month: '2024년 5월',
    items: [
      {
        id: 'product-design-seminar',
        day: '18',
        weekday: '토',
        title: '프로덕트 디자인팀 세미나',
        time: '오후 3:00 - 오전 7:00',
        location: '디스코드',
        highlighted: true,
      },
      {
        id: 'product-design-seminar-followup',
        day: '18',
        weekday: '토',
        title: '프로덕트 디자인팀 세미나',
        time: '오후 3:00 - 오전 7:00',
        location: '디스코드',
        highlighted: true,
      },
      {
        id: 'design-team-first-seminar',
        day: '25',
        weekday: '토',
        title: '프로덕트 디자인팀 세미나',
        time: '-',
        location: '-',
      },
      {
        id: 'product-design-seminar-offline',
        day: '25',
        weekday: '토',
        title: '프로덕트 디자인팀 세미나',
        time: '-',
        location: '오프라인',
      },
    ],
  },
  {
    month: '2024년 6월',
    items: [
      {
        id: 'product-design-seminar-june-1',
        day: '18',
        weekday: '토',
        title: '프로덕트 디자인팀 세미나',
        time: '오후 3:00 - 오전 7:00',
        location: '디스코드',
      },
      {
        id: 'product-design-seminar-june-2',
        day: '18',
        weekday: '토',
        title: '프로덕트 디자인팀 세미나',
        time: '오후 3:00 - 오전 7:00',
        location: '디스코드',
      },
      {
        id: 'product-design-seminar-june-3',
        day: '18',
        weekday: '토',
        title: '프로덕트 디자인팀 세미나',
        time: '오후 3:00 - 오전 7:00',
        location: '디스코드',
      },
      {
        id: 'product-design-seminar-june-4',
        day: '18',
        weekday: '토',
        title: '프로덕트 디자인팀 세미나',
        time: '오후 3:00 - 오전 7:00',
        location: '디스코드',
      },
    ],
  },
];

export const activityHistory: ActivityEntry[] = [
  {
    title: '전체 세미나 출석',
    subtitle: '2022.02.03 | 3차 전체 세미나',
    points: 0,
    total: '307.5점',
    tone: 'attend',
    icon: 'attend',
  },
  {
    title: '전체 세미나 결석',
    subtitle: '2022.02.03 | 3차 전체 세미나',
    points: -1,
    total: '307.5점',
    tone: 'miss',
    icon: 'absent',
  },
  {
    title: '전체 세미나 지각',
    subtitle: '2022.02.03 | 3차 전체 세미나',
    points: -0.5,
    total: '308점',
    tone: 'miss',
    icon: 'late',
  },
  {
    title: '12기 회장',
    subtitle: '2022.06.11',
    points: 100,
    total: '309점',
    tone: 'bonus',
    icon: 'crown',
  },
  {
    title: '12기 부회장',
    subtitle: '2022.06.11',
    points: 100,
    total: '209점',
    tone: 'bonus',
    icon: 'crown-muted',
  },
  {
    title: '프로젝트팀 팀장',
    subtitle: '2022.06.11',
    points: 2,
    total: '109점',
    tone: 'bonus',
    icon: 'medal-gold',
  },
  {
    title: '프로젝트팀 부팀장',
    subtitle: '2022.06.11',
    points: 2,
    total: '107점',
    tone: 'bonus',
    icon: 'medal-purple',
  },
  {
    title: '스태프',
    subtitle: '2022.06.11',
    points: 99,
    total: '105점',
    tone: 'bonus',
    icon: 'staff',
  },
  {
    title: '해커톤 준비 위원회',
    subtitle: '2022.02.03',
    points: 1,
    total: '6점',
    tone: 'bonus',
    icon: 'devil',
  },
  {
    title: '전체 세미나 발표',
    subtitle: '2022.06.11',
    points: 1,
    total: '5점',
    tone: 'bonus',
    icon: 'ruler',
  },
  {
    title: 'Mash-Up 콘텐츠 글 작성',
    subtitle: '2022.06.11',
    points: 0.5,
    total: '4점',
    tone: 'bonus',
    icon: 'star-book',
  },
  {
    title: '프로젝트 발표 성공',
    subtitle: '2022.02.03 | 3차 전체 세미나',
    points: 1,
    total: '3.5점',
    tone: 'bonus',
    icon: 'rocket-success',
  },
  {
    title: '프로젝트 발표 실패',
    subtitle: '2022.02.03 | 3차 전체 세미나',
    points: -0.5,
    total: '2.5점',
    tone: 'miss',
    icon: 'rocket-fail',
  },
];

export const scheduleDetails: Record<string, ScheduleDetail> = {
  'regular-seminar': {
    id: 'regular-seminar',
    title: '1차 정기 세미나',
    dateLabel: '3월 27일',
    timeLabel: '오후 3:00 - 오전 7:00',
    location: '중각 문화마을',
    address: '서울특별시 봉천구 00동 131-6번지',
    notice:
      '여러분 이번 디자인 세미나는 오프라인으로 진행합니다!! 소영,현주,우진이 준비한 디자인 시스템에 대한 발표가 있습니다🔥 3분 발표 준비해주세요! 🧑🏻‍💻준비물: 개인 노트북 필수 지참!',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [
      {
        label: '1부',
        timeRange: 'AM 11:00 - PM 2:00',
        items: [
          {
            order: 1,
            title: '안드로이드 팀 세미나',
            description: 'Android Crew',
            startTime: 'AM 11:00',
          },
          {
            order: 2,
            title: '안드로이드 팀 세미나',
            description: '일반 본문 텍스트 스타일입니다.',
            startTime: 'AM 11:30',
          },
        ],
      },
      {
        label: '2부',
        timeRange: 'PM 2:00 - PM 5:00',
        items: [
          {
            order: 1,
            title: '프로덕트 협업 세션',
            description: '플랫폼별 아이디어를 공유해요.',
            startTime: 'PM 2:20',
          },
        ],
      },
      {
        label: '3부',
        timeRange: 'AM 11:00 - PM 2:00',
        items: [
          {
            order: 1,
            title: '매시업 뉴스',
            description: '',
            startTime: 'PM 2:30',
          },
          {
            order: 2,
            title: '안드로이드 팀 세미나',
            description: 'Android Crew',
            startTime: 'PM 3:00',
          },
          {
            order: 3,
            title: '안드로이드 팀 세미나',
            description: '일반 본문 텍스트 스타일입니다.',
            startTime: 'AM 11:00',
          },
          {
            order: 4,
            title: '상세 일정 타이틀',
            description: '일반 본문 텍스트 스타일입니다.',
            startTime: 'AM 11:00',
          },
          {
            order: 5,
            title: '상세 일정 타이틀',
            description: '일반 본문 텍스트 스타일입니다.',
            startTime: 'AM 11:00',
          },
        ],
      },
    ],
  },
  'product-design-seminar': {
    id: 'product-design-seminar',
    title: '프로덕트 디자인팀 세미나',
    dateLabel: '3월 27일',
    timeLabel: '오후 3:00 - 오전 7:00',
    location: '중각 문화마을',
    address: '서울특별시 봉천구 00동 131-6번지',
    notice:
      '여러분 이번 디자인 세미나는 오프라인으로 진행합니다!! 소영,현주,우진이 준비한 디자인 시스템에 대한 발표가 있습니다🔥 3분 발표 준비해주세요! 🧑🏻‍💻준비물: 개인 노트북 필수 지참!',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [],
  },
  'product-design-seminar-followup': {
    id: 'product-design-seminar-followup',
    title: '프로덕트 디자인팀 세미나',
    dateLabel: '3월 27일',
    timeLabel: '오후 3:00 - 오전 7:00',
    location: '중각 문화마을',
    address: '서울특별시 봉천구 00동 131-6번지',
    notice:
      '여러분 이번 디자인 세미나는 오프라인으로 진행합니다!! 소영,현주,우진이 준비한 디자인 시스템에 대한 발표가 있습니다🔥 3분 발표 준비해주세요! 🧑🏻‍💻준비물: 개인 노트북 필수 지참!',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [],
  },
  'design-team-first-seminar': {
    id: 'design-team-first-seminar',
    title: '프디팀 1차 세미나',
    dateLabel: '3월 27일',
    timeLabel: '-',
    location: '-',
    address: '',
    notice: '',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [],
  },
  'product-design-seminar-offline': {
    id: 'product-design-seminar-offline',
    title: '프로덕트 디자인팀 세미나',
    dateLabel: '3월 27일',
    timeLabel: '-',
    location: '오프라인',
    address: '',
    notice: '',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [],
  },
  'product-design-seminar-june-1': {
    id: 'product-design-seminar-june-1',
    title: '프로덕트 디자인팀 세미나',
    dateLabel: '6월 18일',
    timeLabel: '오후 3:00 - 오전 7:00',
    location: '디스코드',
    address: '',
    notice: '',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [],
  },
  'product-design-seminar-june-2': {
    id: 'product-design-seminar-june-2',
    title: '프로덕트 디자인팀 세미나',
    dateLabel: '6월 18일',
    timeLabel: '오후 3:00 - 오전 7:00',
    location: '디스코드',
    address: '',
    notice: '',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [],
  },
  'product-design-seminar-june-3': {
    id: 'product-design-seminar-june-3',
    title: '프로덕트 디자인팀 세미나',
    dateLabel: '6월 18일',
    timeLabel: '오후 3:00 - 오전 7:00',
    location: '디스코드',
    address: '',
    notice: '',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [],
  },
  'product-design-seminar-june-4': {
    id: 'product-design-seminar-june-4',
    title: '프로덕트 디자인팀 세미나',
    dateLabel: '6월 18일',
    timeLabel: '오후 3:00 - 오전 7:00',
    location: '디스코드',
    address: '',
    notice: '',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [],
  },
  hackathon: {
    id: 'hackathon',
    title: '해커톤',
    dateLabel: '3월 27일 ~ 3월 28일',
    timeLabel: '오후 3:00 - 오전 7:00',
    location: '중각 문화마을',
    address: '서울특별시 봉천구 00동 131-6번지',
    notice:
      '해커톤 일정은 밤샘으로 진행될 수 있어요. 개인 장비와 충전기를 꼭 챙겨 주세요.',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [
      {
        label: '1부',
        timeRange: 'PM 03:00 - PM 11:59',
        items: [
          {
            order: 1,
            title: '해커톤 오리엔테이션',
            description: '팀 구성을 확인하고 해커톤 미션을 안내합니다.',
            startTime: 'PM 03:00',
          },
        ],
      },
    ],
  },
};

export const moreMenuItems: MoreMenuItem[] = [
  { key: 'birthday', label: '생일 축하' },
  { key: 'mascot', label: '매숑이 키우기' },
  { key: 'carrot', label: '당근 흔들기' },
  { key: 'notifications', label: '알림' },
  { key: 'settings', label: '설정' },
];

export const carrotRankingSnapshot: CarrotRankingSnapshot = {
  motto: '외로운 당근',
  myRank: 85,
  myScore: 5_000_000_000,
  myPlatformRank: 1,
  myPlatformScore: 5_000_000_000,
  crew: [
    { rank: 1, name: '김매송', score: 1_000_000_000_000 },
    { rank: 2, name: '박매송', score: 90_000_000_000 },
    { rank: 3, name: '이매송', score: 60_000_000_000 },
    { rank: 4, name: '정매송', score: 20_000_000_000 },
    { rank: 5, name: '손매송', score: 4_000_000_000 },
    { rank: 6, name: '호매송', score: 2_000_000_000 },
    { rank: 7, name: '배매송', score: 1_000_000_000 },
    { rank: 8, name: '류매송', score: 800_000_000 },
    { rank: 9, name: '임매송', score: 700_000_000 },
    { rank: 10, name: '한매송', score: 30_000_000 },
    { rank: 11, name: '매송이', score: 8_000_000 },
  ],
  platform: [
    { rank: 1, name: 'Product Design', score: 1_000_000_000_000 },
    { rank: 2, name: 'Spring', score: 40_000_000 },
    { rank: 3, name: 'iOS', score: 2_000_000 },
    { rank: 4, name: 'Web', score: 80_000 },
    { rank: 5, name: 'Node', score: 50_000 },
    { rank: 6, name: 'Android', score: 40_000 },
  ],
};

export const upcomingBirthdays: BirthdayPerson[] = [];

export const birthdayPreviewPeople: BirthdayPerson[] = [
  {
    id: 'choi-jaeyeong',
    name: '최재영',
    platformLabel: 'Node',
    dateLabel: '04월 19일',
    countdownLabel: 'D-6',
    messagePlaceholder: '재영님에게 남길 생일 메시지를 적어보세요.',
  },
];

export const mascotSnapshot: MascotSnapshot = {
  daysGrown: 44,
  platformLabel: 'Node',
  level: 3,
  levelLabel: '유치원 매숑',
  pointsLeft: 427,
  popcornOwned: 2,
  visitRewards: [
    {
      title: '출석',
      valueLabel: '완료',
      done: true,
    },
    {
      title: '1개',
      valueLabel: '팝콘',
      done: false,
    },
    {
      title: '1개',
      valueLabel: '팝콘',
      done: false,
    },
    {
      title: '1개',
      valueLabel: '팝콘',
      done: false,
    },
  ],
};

export const mascotMissionGroups: MascotMissionGroup[] = [
  {
    title: '매일 미션',
    subtitle: '매일 미션은 매일 밤 12시에 다시 시작돼요',
    missions: [
      {
        title: '매숑이 4번 출석하기',
        rewardLabel: '팝콘 2알',
        progress: 0.24,
        icon: 'attendance',
      },
      {
        title: '내 플랫폼 전부 출석하기',
        rewardLabel: '팝콘 2알',
        progress: 0.24,
        icon: 'fire',
      },
    ],
  },
  {
    title: '개인 미션',
    subtitle: '',
    missions: [
      {
        title: '내 당근 40번 흔들기',
        rewardLabel: '팝콘 2알',
        progress: 0.18,
        icon: 'carrot',
      },
      {
        title: '매숑이 팝콘 8알 주기',
        rewardLabel: '팝콘 3알',
        progress: 0.74,
        icon: 'popcorn',
      },
    ],
  },
  {
    title: '팀 미션',
    subtitle: '',
    missions: [
      {
        title: '내 플랫폼 당근 15000번 흔들기',
        rewardLabel: '팝콘 40알',
        progress: 0.58,
        icon: 'carrot',
      },
    ],
  },
];

export const defaultProfile = {
  nickname: '김매송',
  platform: 'Product Designer',
  studyKey: 'mashup13',
};

export const myPageSnapshot: MyPageSnapshot = {
  nickname: '김매송',
  intro: {
    birthLabel: '96.03.05',
    bio: '매쉬업에 빠룡 묻겠습니다!! 브랜딩팀 야자! 야자!',
    chips: [
      { icon: 'cake', label: '96.03.05' },
      { label: 'Product Designer' },
      { label: 'Mash-Up Corp.' },
      { icon: 'link', label: 'github' },
      { icon: 'link', label: 'LinkedIn' },
      { icon: 'link', label: 'Behance' },
      { label: '@mashong_official' },
    ],
  },
  score: 307.5,
  historyGenerationLabel: '12기',
  activityCards: [
    {
      id: 'signature',
      generationLabel: '13기',
      statusLabel: '활동 중',
      theme: 'violet',
      artVariant: 'sunglasses',
      chips: ['Product Design'],
    },
    {
      id: 'apple',
      generationLabel: '13기',
      statusLabel: '활동 중',
      theme: 'crimson',
      artVariant: 'apple',
      chips: ['Platform', 'Project Team', 'Role'],
    },
    {
      id: 'creature',
      generationLabel: '13기',
      statusLabel: '활동 중',
      theme: 'gold',
      artVariant: 'creature',
      chips: ['Platform', 'Project Team', 'Role'],
    },
    {
      id: 'leaf-cap',
      generationLabel: '13기',
      statusLabel: '활동 중',
      theme: 'teal',
      artVariant: 'leaf-cap',
      chips: ['Platform', 'Project Team', 'Role'],
    },
    {
      id: 'frog-hat',
      generationLabel: '13기',
      statusLabel: '활동 중',
      theme: 'green',
      artVariant: 'frog-hat',
      chips: ['Platform', 'Project Team', 'Role'],
    },
    {
      id: 'goggle',
      generationLabel: '13기',
      statusLabel: '활동 중',
      theme: 'blue',
      artVariant: 'goggle',
      chips: ['Web', 'Project Team', 'Role'],
    },
  ],
  editableCard: {
    generationLabel: '13기',
    platformLabel: 'Product Designer',
    projectTeamLabel: null,
    roleLabel: null,
  },
};

const attendancePlatformBases: Array<{
  id: AttendancePlatformId;
  name: string;
  memberCount: number;
  summaryTotal: number;
  mascotVariant: ActivityCardSnapshot['artVariant'];
}> = [
  {
    id: 'product-design',
    name: 'Product Design',
    memberCount: 20,
    summaryTotal: 19,
    mascotVariant: 'sunglasses',
  },
  {
    id: 'android',
    name: 'Android',
    memberCount: 20,
    summaryTotal: 19,
    mascotVariant: 'frog-hat',
  },
  {
    id: 'ios',
    name: 'iOS',
    memberCount: 20,
    summaryTotal: 19,
    mascotVariant: 'apple',
  },
  {
    id: 'web',
    name: 'Web',
    memberCount: 20,
    summaryTotal: 19,
    mascotVariant: 'goggle',
  },
  {
    id: 'spring',
    name: 'Spring',
    memberCount: 20,
    summaryTotal: 19,
    mascotVariant: 'leaf-cap',
  },
  {
    id: 'node',
    name: 'Node',
    memberCount: 20,
    summaryTotal: 19,
    mascotVariant: 'creature',
  },
];

function createAttendanceOverview(
  scheduleId: string,
  status: AttendanceOverviewStatus,
  notice: string,
): AttendanceOverviewSnapshot {
  const platforms = attendancePlatformBases.map((platform) => ({
    ...platform,
    metrics:
      status === 'complete'
        ? [
            { label: '출석', value: '12', tone: 'positive' as const },
            { label: '지각', value: '1', tone: 'warning' as const },
            { label: '불참', value: '1', tone: 'negative' as const },
          ]
        : [
            {
              label: '출석/전체',
              value: status === 'processing' ? '12/19' : '0/19',
              tone: status === 'processing' ? ('positive' as const) : ('muted' as const),
            },
          ],
  }));

  return {
    scheduleId,
    status,
    notice,
    platforms,
  };
}

const introEmpty: ProfileIntro = {
  chips: [],
};

function createAttendanceProfile(
  nickname: string,
  card: ActivityCardSnapshot,
  intro: ProfileIntro,
) {
  return {
    nickname,
    score: myPageSnapshot.score,
    intro,
    card,
  };
}

function checkpoint(
  key: string,
  primaryLabel: string,
  secondaryLabel: string,
  tone: AttendanceCheckpoint['tone'],
): AttendanceCheckpoint {
  return {
    key,
    primaryLabel,
    secondaryLabel,
    tone,
  };
}

const attendanceMembersInactive = [
  {
    id: 'ga',
    name: '가길동',
    checkpoints: [
      checkpoint('part-1', '1부', '-', 'inactive'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('final', '최종', '', 'final'),
    ],
    sheetProfile: createAttendanceProfile('김매송', myPageSnapshot.activityCards[0], myPageSnapshot.intro),
  },
  {
    id: 'na',
    name: '나길동',
    checkpoints: [
      checkpoint('part-1', '1부', '-', 'inactive'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('final', '최종', '', 'final'),
    ],
    sheetProfile: createAttendanceProfile('김매송', myPageSnapshot.activityCards[0], introEmpty),
  },
  {
    id: 'da',
    name: '다길동',
    checkpoints: [
      checkpoint('part-1', '1부', '-', 'inactive'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('final', '최종', '', 'final'),
    ],
    sheetProfile: createAttendanceProfile('박매송', myPageSnapshot.activityCards[1], introEmpty),
  },
  {
    id: 'ra',
    name: '라길동',
    checkpoints: [
      checkpoint('part-1', '1부', '-', 'inactive'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('part-3', '3부', '-', 'inactive'),
      checkpoint('part-4', '4부', '-', 'inactive'),
      checkpoint('final', '최종', '-', 'final'),
    ],
    sheetProfile: createAttendanceProfile('이매송', myPageSnapshot.activityCards[2], introEmpty),
  },
  {
    id: 'ma',
    name: '마길동',
    checkpoints: [
      checkpoint('part-1', '1부', '-', 'inactive'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('part-3', '3부', '-', 'inactive'),
      checkpoint('part-4', '4부', '-', 'inactive'),
      checkpoint('part-5', '5부', '-', 'inactive'),
      checkpoint('final', '최종', '-', 'final'),
    ],
    sheetProfile: createAttendanceProfile('정매송', myPageSnapshot.activityCards[3], introEmpty),
  },
  {
    id: 'sa',
    name: '사길동',
    checkpoints: [
      checkpoint('part-1', '1부', '-', 'inactive'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('final', '최종', '', 'final'),
    ],
    sheetProfile: createAttendanceProfile('최매송', myPageSnapshot.activityCards[4], introEmpty),
  },
  {
    id: 'ah',
    name: '아길동',
    checkpoints: [
      checkpoint('part-1', '1부', '-', 'inactive'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('final', '최종', '', 'final'),
    ],
    sheetProfile: createAttendanceProfile('오매송', myPageSnapshot.activityCards[5], introEmpty),
  },
];

const attendanceMembersActive = [
  {
    id: 'ga',
    name: '가길동',
    checkpoints: [
      checkpoint('part-1', '출석', '13:30', 'attend'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('final', '최종', '', 'final'),
    ],
    sheetProfile: createAttendanceProfile('김매송', myPageSnapshot.activityCards[0], myPageSnapshot.intro),
  },
  {
    id: 'na',
    name: '나길동',
    checkpoints: [
      checkpoint('part-1', '지각', '13:45', 'late'),
      checkpoint('part-2', '출석', '14:00', 'attend'),
      checkpoint('final', '최종', '', 'final-warning'),
    ],
    sheetProfile: createAttendanceProfile('김매송', myPageSnapshot.activityCards[0], introEmpty),
  },
  {
    id: 'da',
    name: '다길동',
    checkpoints: [
      checkpoint('part-1', '결석', '-', 'absent'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('final', '최종', '', 'final'),
    ],
    sheetProfile: createAttendanceProfile('박매송', myPageSnapshot.activityCards[1], introEmpty),
  },
  {
    id: 'na-2',
    name: '나기둥',
    checkpoints: [
      checkpoint('part-1', '1부', '-', 'inactive'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('part-3', '3부', '-', 'inactive'),
      checkpoint('part-4', '4부', '-', 'inactive'),
      checkpoint('final', '최종', '-', 'final'),
    ],
    sheetProfile: createAttendanceProfile('이매송', myPageSnapshot.activityCards[2], introEmpty),
  },
  {
    id: 'na-3',
    name: '나길두',
    checkpoints: [
      checkpoint('part-1', '1부', '-', 'inactive'),
      checkpoint('part-2', '2부', '-', 'inactive'),
      checkpoint('part-3', '3부', '-', 'inactive'),
      checkpoint('part-4', '4부', '-', 'inactive'),
      checkpoint('part-5', '5부', '-', 'inactive'),
      checkpoint('final', '최종', '-', 'final'),
    ],
    sheetProfile: createAttendanceProfile('정매송', myPageSnapshot.activityCards[3], introEmpty),
  },
];

function createAttendanceDetail(
  platformId: AttendancePlatformId,
  members: typeof attendanceMembersActive,
): AttendancePlatformDetail {
  const platform = attendancePlatformBases.find((item) => item.id === platformId) ?? attendancePlatformBases[0];

  return {
    platformId,
    platformName: platform.name,
    memberCountLabel: `${platform.memberCount}명`,
    members,
  };
}

export const attendanceOverviewByScheduleId: Record<string, AttendanceOverviewSnapshot> = {
  'regular-seminar': createAttendanceOverview('regular-seminar', 'complete', '출석체크가 완료되었어요'),
  'product-design-seminar': createAttendanceOverview(
    'product-design-seminar',
    'processing',
    '중간 집계 중이에요',
  ),
  'product-design-seminar-followup': createAttendanceOverview(
    'product-design-seminar-followup',
    'live',
    '출석체크가 실시간으로 진행되고 있어요',
  ),
  'design-team-first-seminar': createAttendanceOverview(
    'design-team-first-seminar',
    'before',
    '아직 일정 시작 전이에요.',
  ),
  'product-design-seminar-offline': createAttendanceOverview(
    'product-design-seminar-offline',
    'before',
    '아직 일정 시작 전이에요.',
  ),
  hackathon: createAttendanceOverview('hackathon', 'live', '출석체크가 실시간으로 진행되고 있어요'),
};

export const attendancePlatformDetails: Record<
  AttendancePlatformId,
  Partial<Record<AttendanceOverviewStatus, AttendancePlatformDetail>>
> = {
  'product-design': {
    before: createAttendanceDetail('product-design', attendanceMembersInactive),
    processing: createAttendanceDetail('product-design', attendanceMembersInactive),
    live: createAttendanceDetail('product-design', attendanceMembersActive),
    complete: createAttendanceDetail('product-design', attendanceMembersActive),
  },
  android: {
    before: createAttendanceDetail('android', attendanceMembersInactive),
    processing: createAttendanceDetail('android', attendanceMembersInactive),
    live: createAttendanceDetail('android', attendanceMembersActive),
    complete: createAttendanceDetail('android', attendanceMembersActive),
  },
  ios: {
    before: createAttendanceDetail('ios', attendanceMembersInactive),
    processing: createAttendanceDetail('ios', attendanceMembersInactive),
    live: createAttendanceDetail('ios', attendanceMembersActive),
    complete: createAttendanceDetail('ios', attendanceMembersActive),
  },
  web: {
    before: createAttendanceDetail('web', attendanceMembersInactive),
    processing: createAttendanceDetail('web', attendanceMembersInactive),
    live: createAttendanceDetail('web', attendanceMembersActive),
    complete: createAttendanceDetail('web', attendanceMembersActive),
  },
  spring: {
    before: createAttendanceDetail('spring', attendanceMembersInactive),
    processing: createAttendanceDetail('spring', attendanceMembersInactive),
    live: createAttendanceDetail('spring', attendanceMembersActive),
    complete: createAttendanceDetail('spring', attendanceMembersActive),
  },
  node: {
    before: createAttendanceDetail('node', attendanceMembersInactive),
    processing: createAttendanceDetail('node', attendanceMembersInactive),
    live: createAttendanceDetail('node', attendanceMembersActive),
    complete: createAttendanceDetail('node', attendanceMembersActive),
  },
};
