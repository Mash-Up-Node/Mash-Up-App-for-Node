export type Screen =
  | 'login'
  | 'seminar'
  | 'mypage'
  | 'mypage-card'
  | 'mypage-card-edit'
  | 'attendance-overview'
  | 'attendance-platform'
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

export type SeminarBadgeTone = 'sky' | 'violet';

export type WeeklyScheduleStatusTone =
  | 'attend'
  | 'late'
  | 'absent'
  | 'inactive';

export type WeeklyScheduleStep = {
  stageLabel: string;
  statusLabel: string;
  timeLabel: string;
  tone: WeeklyScheduleStatusTone;
};

export type WeeklySchedulePlaceholder = {
  variant: 'preparing' | 'waiting';
  title: string;
  subtitle: string;
};

export type WeeklyScheduleAttendancePanel = {
  kind: 'attendance';
  message: string;
  steps: WeeklyScheduleStep[];
};

export type WeeklySchedulePlaceholderPanel = {
  kind: 'placeholder';
  placeholder: WeeklySchedulePlaceholder;
};

export type WeeklyScheduleNoticePanel = {
  kind: 'notice';
  title: string;
  emptyLabel: string;
};

export type WeeklySchedulePanel =
  | WeeklyScheduleAttendancePanel
  | WeeklySchedulePlaceholderPanel
  | WeeklyScheduleNoticePanel;

export type WeeklyScheduleCard = {
  id: string;
  badgeLabel: string;
  badgeTone: SeminarBadgeTone;
  title: string;
  dateLabel: string;
  timeLabel: string;
  locationLabel: string;
  panel: WeeklySchedulePanel;
  ctaLabel?: string;
};

export type ScheduleItem = {
  id: string;
  day: string;
  weekday: string;
  title: string;
  time: string;
  location: string;
  highlighted?: boolean;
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
  notice?: string;
  attendanceLabel: string;
  agenda: ScheduleAgendaGroup[];
};

export type AttendanceOverviewStatus =
  | 'before'
  | 'live'
  | 'processing'
  | 'complete';

export type AttendanceMetricTone =
  | 'positive'
  | 'warning'
  | 'negative'
  | 'muted';

export type AttendancePlatformId =
  | 'product-design'
  | 'android'
  | 'ios'
  | 'web'
  | 'spring'
  | 'node';

export type AttendanceOverviewMetric = {
  label: string;
  value: string;
  tone: AttendanceMetricTone;
};

export type AttendancePlatformSummary = {
  id: AttendancePlatformId;
  name: string;
  memberCount: number;
  summaryTotal: number;
  mascotVariant: ActivityCardArtVariant;
  metrics: AttendanceOverviewMetric[];
};

export type AttendanceOverviewSnapshot = {
  scheduleId: string;
  status: AttendanceOverviewStatus;
  notice: string;
  platforms: AttendancePlatformSummary[];
};

export type AttendanceCheckpointTone =
  | 'attend'
  | 'late'
  | 'absent'
  | 'inactive'
  | 'final'
  | 'final-warning';

export type AttendanceCheckpoint = {
  key: string;
  primaryLabel: string;
  secondaryLabel: string;
  tone: AttendanceCheckpointTone;
};

export type AttendanceMemberSheetProfile = {
  nickname: string;
  score: number;
  intro: ProfileIntro;
  card: ActivityCardSnapshot;
};

export type AttendanceMemberRecord = {
  id: string;
  name: string;
  checkpoints: AttendanceCheckpoint[];
  sheetProfile: AttendanceMemberSheetProfile;
};

export type AttendancePlatformDetail = {
  platformId: AttendancePlatformId;
  platformName: string;
  memberCountLabel: string;
  members: AttendanceMemberRecord[];
};

export type ActivityTone = 'miss' | 'attend' | 'bonus';

export type ActivityHistoryIcon =
  | 'attend'
  | 'absent'
  | 'late'
  | 'crown'
  | 'crown-muted'
  | 'medal-gold'
  | 'medal-purple'
  | 'staff'
  | 'devil'
  | 'ruler'
  | 'star-book'
  | 'rocket-success'
  | 'rocket-fail';

export type ActivityEntry = {
  title: string;
  subtitle: string;
  points: number;
  total: string;
  tone: ActivityTone;
  icon: ActivityHistoryIcon;
};

export type ProfileChip = {
  label: string;
  icon?: 'cake' | 'link';
};

export type ProfileIntro = {
  birthLabel?: string;
  bio?: string;
  chips: ProfileChip[];
};

export type ActivityCardTheme =
  | 'violet'
  | 'crimson'
  | 'gold'
  | 'teal'
  | 'green'
  | 'blue';

export type ActivityCardArtVariant =
  | 'sunglasses'
  | 'apple'
  | 'creature'
  | 'leaf-cap'
  | 'frog-hat'
  | 'goggle';

export type ActivityCardSnapshot = {
  id: string;
  generationLabel: string;
  statusLabel: string;
  theme: ActivityCardTheme;
  artVariant: ActivityCardArtVariant;
  chips: string[];
};

export type ActivityCardDraft = {
  generationLabel: string;
  platformLabel: string;
  projectTeamLabel: string | null;
  roleLabel: string | null;
};

export type MyPageSnapshot = {
  nickname: string;
  intro: ProfileIntro;
  score: number;
  historyGenerationLabel: string;
  activityCards: ActivityCardSnapshot[];
  editableCard: ActivityCardDraft;
};

export type MoreMenuKey =
  | 'birthday'
  | 'mascot'
  | 'carrot'
  | 'notifications'
  | 'settings';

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
  motto: string;
  myRank: number | null;
  myScore: number | null;
  myPlatformRank: number | null;
  myPlatformScore: number | null;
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

export type MascotVisitRewardKind = 'attendance' | 'popcorn';

export type MascotVisitReward = {
  id: string;
  label: string;
  valueLabel: string;
  kind: MascotVisitRewardKind;
  done: boolean;
};

export type MascotRoomTheme =
  | 'design'
  | 'ios'
  | 'web'
  | 'android'
  | 'spring'
  | 'node';

export type MascotRoomPeriod =
  | 'morning'
  | 'afternoon'
  | 'evening'
  | 'late-night';

export type MascotRoomMood = 'idle' | 'working' | 'feeding' | 'trophy';

export type MascotPhrase = {
  text: string;
  mood: MascotRoomMood;
};

export type MascotSnapshot = {
  id: number;
  score: number;
  missionPopcornCount: number;
  platformLabel: string;
  roomTheme: MascotRoomTheme;
  roomPeriod: MascotRoomPeriod;
  roomMood: MascotRoomMood;
  speech: string;
  level: number;
  maxLevel: number;
  levelLabel: string;
  pointsLeft: number;
  progress: number;
  popcornOwned: number;
  visitRewards: MascotVisitReward[];
  idlePhrases: MascotPhrase[];
  feedPhrases: MascotPhrase[];
  missionPolicyLabel: string;
};

export type MascotMissionIcon =
  | 'attendance'
  | 'fire'
  | 'carrot'
  | 'popcorn'
  | 'target'
  | 'surprise';

export type MascotMissionState = 'active' | 'claimable' | 'completed';

export type MascotMission = {
  id: string;
  title: string;
  rewardCount: number;
  progress: number;
  icon: MascotMissionIcon;
  state: MascotMissionState;
  timerLabel?: string;
  completeLabel?: string;
};

export type MascotMissionGroup = {
  key: 'daily' | 'personal' | 'team';
  title: string;
  subtitle: string;
  missions: MascotMission[];
};

export type MascotSurpriseMission = {
  id: string;
  title: string;
  rewardCount: number;
  timerLabel: string;
  icon: 'surprise';
};

export type MascotMissionRewardPopup = {
  missionId: string;
  title: string;
  description: string;
  rewardCount: number;
  art: 'popcorn' | 'trophy';
};
