export type Screen =
  | 'login'
  | 'seminar'
  | 'mypage'
  | 'more'
  | 'carrot'
  | 'schedule-detail'
  | 'birthday'
  | 'mascot'
  | 'mascot-mission';

export type RootScreen = 'seminar' | 'mypage';

export type ScheduleTab = 'week' | 'all';

export type FlashTone = 'info' | 'success' | 'error';

export type CameraCaptureSource = 'camera' | 'restored';

export type CameraCapture = {
  url: string;
  format?: string;
  source: CameraCaptureSource;
};

export type WeekHighlight = {
  badge: string;
  title: string;
  time: string;
  location: string;
};

export type ScheduleItem = {
  id: string;
  day: string;
  weekday: string;
  title: string;
  time: string;
  location: string;
};

export type ScheduleGroup = {
  month: string;
  items: ScheduleItem[];
};

export type ScheduleAgendaItem = {
  order: number;
  title: string;
  description: string;
  startTime: string;
};

export type ScheduleAgendaGroup = {
  label: string;
  timeRange: string;
  items: ScheduleAgendaItem[];
};

export type ScheduleDetail = {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  address: string;
  notice: string;
  attendanceLabel: string;
  agenda: ScheduleAgendaGroup[];
};

export type ActivityTone = 'miss' | 'attend' | 'bonus';

export type ActivityEntry = {
  title: string;
  subtitle: string;
  points: number;
  total: string;
  tone: ActivityTone;
};

export type MoreMenuKey = 'birthday' | 'mascot' | 'carrot' | 'notifications' | 'settings';

export type MoreMenuItem = {
  key: MoreMenuKey;
  label: string;
};

export type CarrotTab = 'crew' | 'platform';

export type CarrotRankingEntry = {
  rank: number;
  name: string;
  score: number;
};

export type CarrotRankingSnapshot = {
  roundLabel: string;
  rangeLabel: string;
  daysLeft: number;
  motto: string;
  myRank: number;
  myScore: number;
  crew: CarrotRankingEntry[];
  platform: CarrotRankingEntry[];
};

export type BirthdayPerson = {
  id: string;
  name: string;
  platformLabel: string;
  dateLabel: string;
  countdownLabel: string;
  messagePlaceholder: string;
};

export type MascotVisitReward = {
  title: string;
  valueLabel: string;
  done: boolean;
};

export type MascotSnapshot = {
  daysGrown: number;
  platformLabel: string;
  level: number;
  levelLabel: string;
  pointsLeft: number;
  popcornOwned: number;
  visitRewards: MascotVisitReward[];
};

export type MascotMissionIcon = 'attendance' | 'fire' | 'carrot' | 'popcorn';

export type MascotMission = {
  title: string;
  rewardLabel: string;
  progress: number;
  icon: MascotMissionIcon;
};

export type MascotMissionGroup = {
  title: string;
  subtitle: string;
  missions: MascotMission[];
};
