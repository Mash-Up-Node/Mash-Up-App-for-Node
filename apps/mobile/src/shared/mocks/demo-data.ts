import type {
  ActivityEntry,
  BirthdayPerson,
  CarrotRankingSnapshot,
  MascotMissionGroup,
  MascotSnapshot,
  MoreMenuItem,
  ScheduleDetail,
  ScheduleGroup,
  WeekHighlight,
} from '../../app/types';

export const weekHighlights: WeekHighlight[] = [
  {
    badge: '다가오는 일정',
    title: 'Workshop',
    time: '2026.03.28 토요일 · 오후 03:00',
    location: '디투펜션 1동',
  },
  {
    badge: '체크 포인트',
    title: '플랫폼별 출석 현황',
    time: '체크인 마감까지 25분',
    location: 'Node / Web / Design',
  },
];

export const scheduleGroups: ScheduleGroup[] = [
  {
    month: '2026년 2월',
    items: [
      {
        id: 'ot',
        day: '28',
        weekday: '토',
        title: 'OT',
        time: '오후 03:00 - 오후 05:30',
        location: '5층 (박병원홀 / 이벤트홀)',
      },
    ],
  },
  {
    month: '2026년 3월',
    items: [
      {
        id: 'node-buddy-mission',
        day: '21',
        weekday: '토',
        title: '노드 버디미션',
        time: '오후 01:00 - 오후 06:00',
        location: '링크월드',
      },
      {
        id: 'workshop',
        day: '28',
        weekday: '토',
        title: 'Workshop',
        time: '오후 03:00 - 오후 11:59',
        location: '디투펜션 - 1동',
      },
      {
        id: 'workshop-day-2',
        day: '29',
        weekday: '일',
        title: 'Workshop 2일차',
        time: '오전 05:00 - 오전 11:00',
        location: '디투펜션 - 세미나룸',
      },
    ],
  },
];

export const activityHistory: ActivityEntry[] = [
  {
    title: '전체 세미나 결석',
    subtitle: '2026-03-29 | Workshop 2일차',
    points: 0,
    total: '2점',
    tone: 'miss',
  },
  {
    title: '전체 세미나 출석',
    subtitle: '2026-03-28 | Workshop',
    points: 1,
    total: '2점',
    tone: 'attend',
  },
  {
    title: '회고 제출 보너스',
    subtitle: '2026-03-30 | Sprint Review',
    points: 1,
    total: '보너스',
    tone: 'bonus',
  },
];

export const scheduleDetails: Record<string, ScheduleDetail> = {
  ot: {
    id: 'ot',
    title: 'OT',
    dateLabel: '02월 28일',
    timeLabel: 'PM 03:00 - PM 05:30',
    location: '5층 (박병원홀 / 이벤트홀)',
    address: '서울 마포구 마포대로 122',
    notice: '3시까지 늦지 않게 와주세요! 3:30분부터는 지각 처리 됩니다!',
    attendanceLabel: '플랫폼 출석현황 보러가기',
    agenda: [
      {
        label: '1부',
        timeRange: 'PM 03:00 - PM 04:00',
        items: [
          {
            order: 1,
            title: 'Mash-Up 16기 활동 및 플랫폼 소개',
            description: 'Mash-Up에 대해 알아가봐요!',
            startTime: 'PM 03:00',
          },
        ],
      },
      {
        label: '2부',
        timeRange: 'PM 04:20 - PM 05:30',
        items: [
          {
            order: 1,
            title: '플랫폼별 자기소개',
            description: '플랫폼끼리 서로 알아가봐요!',
            startTime: 'PM 04:20',
          },
          {
            order: 2,
            title: '레크리에이션',
            description: '가볍게 친해질 수 있는 게임을 진행해요.',
            startTime: 'PM 04:40',
          },
        ],
      },
    ],
  },
  'node-buddy-mission': {
    id: 'node-buddy-mission',
    title: '노드 버디미션',
    dateLabel: '03월 21일',
    timeLabel: 'PM 01:00 - PM 06:00',
    location: '링크월드',
    address: '서울 마포구 양화로 12 링크월드 4층',
    notice: '버디미션은 노트북을 꼭 챙겨 와주세요. 플랫폼별 아이스브레이킹이 함께 진행됩니다.',
    attendanceLabel: '팀별 버디 현황 보러가기',
    agenda: [
      {
        label: '1부',
        timeRange: 'PM 01:00 - PM 03:00',
        items: [
          {
            order: 1,
            title: '버디 매칭 체크인',
            description: '현장 도착 후 버디 매칭과 팀별 착석을 진행합니다.',
            startTime: 'PM 01:00',
          },
          {
            order: 2,
            title: 'Node 미션 브리핑',
            description: '미션 목표와 제출 규칙을 소개합니다.',
            startTime: 'PM 01:30',
          },
        ],
      },
      {
        label: '2부',
        timeRange: 'PM 03:30 - PM 06:00',
        items: [
          {
            order: 1,
            title: '버디 협업 미션',
            description: '버디와 함께 요구사항을 구현하고 제출합니다.',
            startTime: 'PM 03:30',
          },
        ],
      },
    ],
  },
  workshop: {
    id: 'workshop',
    title: 'Workshop',
    dateLabel: '03월 28일',
    timeLabel: 'PM 03:00 - PM 11:59',
    location: '디투펜션 - 1동',
    address: '경기 가평군 청평면 디투펜션 1동',
    notice: '워크숍은 숙박 일정이 포함되어 있어요. 짐과 세면도구를 꼭 챙겨 주세요.',
    attendanceLabel: '워크숍 출석현황 보러가기',
    agenda: [
      {
        label: '1부',
        timeRange: 'PM 03:00 - PM 06:00',
        items: [
          {
            order: 1,
            title: '숙소 배정 및 체크인',
            description: '플랫폼별 배정 룸을 확인하고 짐을 정리합니다.',
            startTime: 'PM 03:00',
          },
          {
            order: 2,
            title: '워크숍 오프닝',
            description: '워크숍 목표와 저녁 프로그램을 소개합니다.',
            startTime: 'PM 04:00',
          },
        ],
      },
      {
        label: '2부',
        timeRange: 'PM 07:00 - PM 11:59',
        items: [
          {
            order: 1,
            title: '네트워킹 & 팀 프로그램',
            description: '플랫폼 믹스 팀 프로그램과 자유 네트워킹을 진행합니다.',
            startTime: 'PM 07:00',
          },
        ],
      },
    ],
  },
  'workshop-day-2': {
    id: 'workshop-day-2',
    title: 'Workshop 2일차',
    dateLabel: '03월 29일',
    timeLabel: 'AM 05:00 - AM 11:00',
    location: '디투펜션 - 세미나룸',
    address: '경기 가평군 청평면 디투펜션 세미나룸',
    notice: '2일차 오전 세션은 아침 식사 후 바로 시작됩니다. 체크아웃 시간을 꼭 확인해 주세요.',
    attendanceLabel: '2일차 출석현황 보러가기',
    agenda: [
      {
        label: '1부',
        timeRange: 'AM 09:00 - AM 11:00',
        items: [
          {
            order: 1,
            title: '회고 공유',
            description: '워크숍에서 느낀 점과 다음 액션을 나눕니다.',
            startTime: 'AM 09:00',
          },
          {
            order: 2,
            title: '마무리 안내',
            description: '체크아웃과 이후 일정 공지를 진행합니다.',
            startTime: 'AM 10:20',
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
  roundLabel: '54회차',
  rangeLabel: '26.03.20 - 26.04.03',
  daysLeft: 3,
  motto: '노력 없이 성과를 이루고 싶다',
  myRank: 5,
  myScore: 70,
  crew: [
    { rank: 1, name: '최재영', score: 993 },
    { rank: 2, name: '이미나', score: 530 },
    { rank: 3, name: '박준형', score: 421 },
    { rank: 4, name: '윤세아', score: 188 },
    { rank: 5, name: '박민수', score: 70 },
  ],
  platform: [
    { rank: 1, name: 'Node 팀', score: 1980 },
    { rank: 2, name: 'Web 팀', score: 1715 },
    { rank: 3, name: 'Design 팀', score: 1404 },
    { rank: 4, name: 'iOS 팀', score: 1120 },
    { rank: 5, name: 'Android 팀', score: 970 },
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
  nickname: '박민수',
  platform: 'Node',
  studyKey: 'mashup16',
};
