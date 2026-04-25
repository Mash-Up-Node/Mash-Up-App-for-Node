import type {
  ActivityCardArtVariant,
  ActivityCardSnapshot,
  ActivityCardTheme,
  AttendanceCheckpoint,
  AttendanceOverviewMetric,
  AttendanceOverviewSnapshot,
  AttendanceOverviewStatus,
  AttendancePlatformDetail,
  AttendancePlatformId,
  AttendancePlatformSummary,
  ProfileChip,
  ProfileIntro,
  ScheduleAgendaGroup,
  ScheduleDetail,
  ScheduleGroup,
  ScheduleItem,
  WeeklyScheduleCard,
  WeeklyScheduleStatusTone,
} from '../../../app/types';
import type {
  AttendanceCheckpointResponseDto,
  GetAttendancePlatformMembersResponseDto,
  GetAttendancePlatformsResponseDto,
  GetSeminarDetailResponseDto,
  GetSeminarsResponseDto,
  GetWeeklySeminarResponseDto,
  SeminarAttendancePhaseResponseDto,
  SeminarAttendanceRecordResponseDto,
  SeminarAttendanceStatusResponseDto,
  SeminarListItemResponseDto,
  SeminarPlatformResponseDto,
} from '../api/contracts';

const SEOUL_TIME_ZONE = 'Asia/Seoul';

const weekdayLabelByValue = {
  MON: '월',
  TUE: '화',
  WED: '수',
  THU: '목',
  FRI: '금',
  SAT: '토',
  SUN: '일',
} satisfies Record<SeminarListItemResponseDto['weekday'], string>;

const platformIdByValue: Record<
  SeminarPlatformResponseDto,
  AttendancePlatformId
> = {
  DESIGN: 'product-design',
  ANDROID: 'android',
  iOS: 'ios',
  WEB: 'web',
  SPRING: 'spring',
  NODE: 'node',
};

const platformLabelByValue: Record<SeminarPlatformResponseDto, string> = {
  DESIGN: 'Product Design',
  ANDROID: 'Android',
  iOS: 'iOS',
  WEB: 'Web',
  SPRING: 'Spring',
  NODE: 'Node',
};

const platformThemeByValue: Record<
  SeminarPlatformResponseDto,
  ActivityCardTheme
> = {
  DESIGN: 'violet',
  ANDROID: 'green',
  iOS: 'crimson',
  WEB: 'blue',
  SPRING: 'teal',
  NODE: 'gold',
};

const platformArtByValue: Record<
  SeminarPlatformResponseDto,
  ActivityCardArtVariant
> = {
  DESIGN: 'sunglasses',
  ANDROID: 'frog-hat',
  iOS: 'apple',
  WEB: 'goggle',
  SPRING: 'leaf-cap',
  NODE: 'creature',
};

const overviewStatusByPhase: Record<
  SeminarAttendancePhaseResponseDto,
  AttendanceOverviewStatus
> = {
  BEFORE: 'before',
  IN_PROGRESS: 'live',
  AGGREGATING: 'processing',
  COMPLETED: 'complete',
};

function parseDate(value: string | null) {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDateParts(value: string | null) {
  const date = parseDate(value);

  if (!date) {
    return null;
  }

  const parts = new Intl.DateTimeFormat('ko-KR', {
    timeZone: SEOUL_TIME_ZONE,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(date);

  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';

  return {
    year: getPart('year'),
    month: getPart('month'),
    day: getPart('day'),
  };
}

function formatKoreanDate(value: string | null) {
  const parts = formatDateParts(value);

  if (!parts) {
    return '-';
  }

  return `${parts.month}월 ${parts.day}일`;
}

function formatShortDate(value: string | null) {
  const parts = formatDateParts(value);

  if (!parts) {
    return '';
  }

  return `${parts.year.slice(2)}.${parts.month.padStart(2, '0')}.${parts.day.padStart(2, '0')}`;
}

function formatTime(value: string | null) {
  const date = parseDate(value);

  if (!date) {
    return '-';
  }

  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: SEOUL_TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

function formatDetailTime(value: string | null) {
  const date = parseDate(value);

  if (!date) {
    return '-';
  }

  return new Intl.DateTimeFormat('en-US', {
    timeZone: SEOUL_TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

function formatTimeRange(startsAt: string | null, endsAt: string | null) {
  if (!startsAt || !endsAt) {
    return '-';
  }

  return `${formatTime(startsAt)} - ${formatTime(endsAt)}`;
}

function formatDetailTimeRange(startsAt: string | null, endsAt: string | null) {
  if (!startsAt || !endsAt) {
    return '-';
  }

  return `${formatDetailTime(startsAt)} - ${formatDetailTime(endsAt)}`;
}

function formatAttendanceTime(value: string | null) {
  const date = parseDate(value);

  if (!date) {
    return '-';
  }

  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: SEOUL_TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

function mapWeeklyStepTone(
  status: SeminarAttendanceStatusResponseDto,
): WeeklyScheduleStatusTone {
  if (status === 'ATTENDED') {
    return 'attend';
  }

  if (status === 'LATE') {
    return 'late';
  }

  if (status === 'ABSENT') {
    return 'absent';
  }

  return 'inactive';
}

function mapStatusLabel(
  status: SeminarAttendanceStatusResponseDto,
  label: string,
) {
  if (label === '최종') {
    if (status === 'ATTENDED') {
      return '출석 완료!';
    }

    if (status === 'LATE') {
      return '지각이에요..';
    }

    if (status === 'ABSENT') {
      return '결석이에요..';
    }

    return '-';
  }

  if (status === 'ATTENDED') {
    return '출석';
  }

  if (status === 'LATE') {
    return '지각';
  }

  if (status === 'ABSENT') {
    return '결석';
  }

  return '-';
}

function mapWeeklyAttendanceRecords(
  records: SeminarAttendanceRecordResponseDto[],
) {
  return records.map((record) => ({
    stageLabel: record.label,
    statusLabel: mapStatusLabel(record.status, record.label),
    timeLabel: record.label === '최종' ? '' : formatTime(record.checkedAt),
    tone: mapWeeklyStepTone(record.status),
  }));
}

export function mapWeeklySchedule(
  response: GetWeeklySeminarResponseDto,
): WeeklyScheduleCard | null {
  const seminar = response.thisWeekSeminar;

  if (!seminar) {
    return null;
  }

  return {
    id: String(seminar.seminarId),
    badgeLabel: seminar.badge.label,
    badgeTone: seminar.badge.type === 'DESIGN' ? 'violet' : 'sky',
    title: seminar.title,
    dateLabel: formatKoreanDate(seminar.startsAt),
    timeLabel: formatTimeRange(seminar.startsAt, seminar.endsAt),
    locationLabel: seminar.locationName ?? '-',
    panel: {
      kind: 'attendance',
      message: `${seminar.attendance.viewerName}님의 현재 출석현황이에요`,
      steps: mapWeeklyAttendanceRecords(seminar.attendance.records),
    },
    ctaLabel: '상세 스케줄 보러가기',
  };
}

export function mapScheduleGroups(
  response: GetSeminarsResponseDto,
): ScheduleGroup[] {
  return response.months.map((month) => ({
    month: `${month.year}년 ${month.month}월`,
    items: month.items.map(
      (item): ScheduleItem => ({
        id: String(item.seminarId),
        day: item.date.slice(-2).replace(/^0/, ''),
        weekday: weekdayLabelByValue[item.weekday],
        title: item.title,
        time: formatTimeRange(item.startsAt, item.endsAt),
        location: item.locationName ?? '-',
        highlighted: item.isHighlighted,
      }),
    ),
  }));
}

function mapAgendaGroups(
  response: GetSeminarDetailResponseDto,
): ScheduleAgendaGroup[] {
  return response.programSections.map((section) => ({
    label: section.title,
    timeRange: formatDetailTimeRange(section.startsAt, section.endsAt),
    items: section.items.map((item) => ({
      order: item.order,
      title: item.title,
      description: item.description ?? '',
      startTime: formatDetailTime(item.startsAt),
    })),
  }));
}

export function mapScheduleDetail(
  response: GetSeminarDetailResponseDto,
): ScheduleDetail {
  return {
    id: String(response.seminarId),
    title: response.title,
    dateLabel: formatKoreanDate(response.startsAt ?? response.date),
    timeLabel: formatTimeRange(response.startsAt, response.endsAt),
    location: response.location.name ?? '-',
    address: response.location.address ?? '',
    notice: response.notice ?? undefined,
    attendanceLabel: response.attendanceAvailable
      ? '플랫폼 출석현황 보러가기'
      : '출석현황 준비 중',
    agenda: mapAgendaGroups(response),
  };
}

function mapOverviewMetricTone(
  phase: SeminarAttendancePhaseResponseDto,
): AttendanceOverviewMetric['tone'] {
  if (phase === 'BEFORE') {
    return 'muted';
  }

  return 'positive';
}

function mapOverviewMetrics(
  phase: SeminarAttendancePhaseResponseDto,
  summary: GetAttendancePlatformsResponseDto['platforms'][number]['summary'],
): AttendanceOverviewMetric[] {
  if (phase === 'COMPLETED') {
    return [
      { label: '출석', value: String(summary.attended), tone: 'positive' },
      { label: '지각', value: String(summary.late), tone: 'warning' },
      { label: '불참', value: String(summary.absent), tone: 'negative' },
    ];
  }

  return [
    {
      label: '출석/전체',
      value: `${summary.attended}/${summary.total}`,
      tone: mapOverviewMetricTone(phase),
    },
  ];
}

export function mapAttendanceOverview(
  response: GetAttendancePlatformsResponseDto,
): AttendanceOverviewSnapshot {
  return {
    scheduleId: String(response.seminarId),
    status: overviewStatusByPhase[response.attendancePhase],
    notice: response.banner.message,
    platforms: response.platforms.map(
      (platform): AttendancePlatformSummary => ({
        id: platformIdByValue[platform.platform],
        name: platform.label,
        memberCount: platform.memberCount,
        summaryTotal: platform.summary.total,
        mascotVariant: platformArtByValue[platform.platform],
        metrics: mapOverviewMetrics(response.attendancePhase, platform.summary),
      }),
    ),
  };
}

function mapCheckpointTone(
  checkpoint: AttendanceCheckpointResponseDto,
  record: SeminarAttendanceRecordResponseDto | undefined,
): AttendanceCheckpoint['tone'] {
  if (checkpoint.label === '최종') {
    if (record?.status === 'LATE' || record?.status === 'ABSENT') {
      return 'final-warning';
    }

    return 'final';
  }

  if (!record || record.status === 'PENDING') {
    return 'inactive';
  }

  if (record.status === 'ATTENDED') {
    return 'attend';
  }

  if (record.status === 'LATE') {
    return 'late';
  }

  return 'absent';
}

function mapCheckpointPrimaryLabel(
  checkpoint: AttendanceCheckpointResponseDto,
  record: SeminarAttendanceRecordResponseDto | undefined,
) {
  if (!record || record.status === 'PENDING') {
    return checkpoint.label;
  }

  if (checkpoint.label === '최종') {
    return checkpoint.label;
  }

  return mapStatusLabel(record.status, checkpoint.label);
}

function mapCheckpoint(
  checkpoint: AttendanceCheckpointResponseDto,
  record: SeminarAttendanceRecordResponseDto | undefined,
): AttendanceCheckpoint {
  return {
    key: String(checkpoint.checkpointId),
    primaryLabel: mapCheckpointPrimaryLabel(checkpoint, record),
    secondaryLabel: formatAttendanceTime(record?.checkedAt ?? null),
    tone: mapCheckpointTone(checkpoint, record),
  };
}

function mapSocialLabel(
  key: keyof GetAttendancePlatformMembersResponseDto['members'][number]['profile']['socialLinks'],
) {
  if (key === 'linkedin') {
    return 'LinkedIn';
  }

  if (key === 'instagram') {
    return 'Instagram';
  }

  if (key === 'tistory') {
    return 'Tistory';
  }

  return key;
}

function mapIntro(
  profile: GetAttendancePlatformMembersResponseDto['members'][number]['profile'],
): ProfileIntro {
  const chips: ProfileChip[] = [];
  const birthLabel = formatShortDate(profile.birthday);

  if (birthLabel) {
    chips.push({ icon: 'cake', label: birthLabel });
  }

  if (profile.jobTitle) {
    chips.push({ label: profile.jobTitle });
  }

  if (profile.company) {
    chips.push({ label: profile.company });
  }

  for (const key of Object.keys(profile.socialLinks) as Array<
    keyof typeof profile.socialLinks
  >) {
    if (profile.socialLinks[key]) {
      chips.push({ icon: 'link', label: mapSocialLabel(key) });
    }
  }

  return {
    birthLabel,
    bio: profile.bio ?? undefined,
    chips,
  };
}

function mapActivityCard(
  member: GetAttendancePlatformMembersResponseDto['members'][number],
): ActivityCardSnapshot {
  const platform = member.activityCard.platform;

  return {
    id: `member-${member.memberId}`,
    generationLabel: `${member.activityCard.generationNumber}기`,
    statusLabel: member.activityCard.status === 'ACTIVE' ? '활동 중' : '비활성',
    theme: platformThemeByValue[platform],
    artVariant: platformArtByValue[platform],
    chips: [platformLabelByValue[platform]],
  };
}

export function mapAttendancePlatformDetail(
  response: GetAttendancePlatformMembersResponseDto,
): AttendancePlatformDetail {
  return {
    platformId: platformIdByValue[response.platform],
    platformName: response.label,
    memberCountLabel: `${response.memberCount}명`,
    members: response.members.map((member) => ({
      id: String(member.memberId),
      name: member.name,
      checkpoints: response.checkpoints.map((checkpoint) =>
        mapCheckpoint(
          checkpoint,
          member.records.find(
            (record) => record.checkpointId === checkpoint.checkpointId,
          ),
        ),
      ),
      sheetProfile: {
        nickname: member.name,
        score: member.profile.activityScore,
        intro: mapIntro(member.profile),
        card: mapActivityCard(member),
      },
    })),
  };
}
