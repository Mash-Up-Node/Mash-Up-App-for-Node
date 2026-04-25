export type SeminarPlatformResponseDto =
  | 'DESIGN'
  | 'ANDROID'
  | 'iOS'
  | 'WEB'
  | 'SPRING'
  | 'NODE';

export type SeminarBadgeTypeResponseDto = 'SEMINAR' | 'DESIGN';

export type SeminarAttendancePhaseResponseDto =
  | 'BEFORE'
  | 'IN_PROGRESS'
  | 'AGGREGATING'
  | 'COMPLETED';

export type SeminarAttendanceStatusResponseDto =
  | 'ATTENDED'
  | 'LATE'
  | 'ABSENT'
  | 'PENDING';

export type SeminarBannerToneResponseDto =
  | 'info'
  | 'success'
  | 'warning'
  | 'error';

export type SeminarGenerationResponseDto = {
  id: number;
  number: number;
};

export type SeminarAttendanceRecordResponseDto = {
  checkpointId?: number;
  label: string;
  status: SeminarAttendanceStatusResponseDto;
  checkedAt: string | null;
};

export type GetWeeklySeminarRequestDto = Record<string, never>;

export type WeeklySeminarResponseDto = {
  seminarId: number;
  badge: {
    type: SeminarBadgeTypeResponseDto;
    label: string;
  };
  title: string;
  startsAt: string | null;
  endsAt: string | null;
  locationName: string | null;
  notice: string | null;
  attendance: {
    phase: SeminarAttendancePhaseResponseDto;
    viewerName: string;
    records: SeminarAttendanceRecordResponseDto[];
  };
};

export type GetWeeklySeminarResponseDto = {
  serverTime: string;
  generation: SeminarGenerationResponseDto;
  daysUntilNextSeminar: number;
  thisWeekSeminar: WeeklySeminarResponseDto | null;
};

export type GetSeminarsRequestDto = Record<string, never>;

export type SeminarListItemResponseDto = {
  seminarId: number;
  date: string;
  weekday: 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN';
  title: string;
  startsAt: string | null;
  endsAt: string | null;
  locationName: string | null;
  isHighlighted?: boolean;
};

export type GetSeminarsResponseDto = {
  generation: SeminarGenerationResponseDto;
  months: Array<{
    year: number;
    month: number;
    items: SeminarListItemResponseDto[];
  }>;
};

export type GetSeminarDetailRequestDto = {
  seminarId: string;
};

export type GetSeminarDetailResponseDto = {
  seminarId: number;
  title: string;
  date: string;
  startsAt: string | null;
  endsAt: string | null;
  location: {
    name: string | null;
    address: string | null;
    latitude: number | null;
    longitude: number | null;
    mapImageUrl: string | null;
  };
  notice: string | null;
  programSections: Array<{
    sectionNo: number;
    title: string;
    startsAt: string | null;
    endsAt: string | null;
    items: Array<{
      order: number;
      title: string;
      description: string | null;
      startsAt: string | null;
    }>;
  }>;
  attendanceAvailable: boolean;
};

export type GetAttendancePlatformsRequestDto = {
  seminarId: string;
};

export type AttendanceCheckpointResponseDto = {
  checkpointId: number;
  label: string;
  order: number;
};

export type GetAttendancePlatformsResponseDto = {
  seminarId: number;
  title: string;
  attendancePhase: SeminarAttendancePhaseResponseDto;
  banner: {
    tone: SeminarBannerToneResponseDto;
    message: string;
  };
  checkpoints: AttendanceCheckpointResponseDto[];
  platforms: Array<{
    platformId: string;
    platform: SeminarPlatformResponseDto;
    label: string;
    memberCount: number;
    summary: {
      total: number;
      attended: number;
      late: number;
      absent: number;
    };
  }>;
};

export type GetAttendancePlatformMembersRequestDto = {
  seminarId: string;
  platformId: string;
};

export type AttendancePlatformMemberProfileResponseDto = {
  birthday: string | null;
  jobTitle: string | null;
  company: string | null;
  bio: string | null;
  socialLinks: Partial<
    Record<'instagram' | 'github' | 'behance' | 'linkedin' | 'tistory', string>
  >;
  activityScore: number;
};

export type GetAttendancePlatformMembersResponseDto = {
  seminarId: number;
  platform: SeminarPlatformResponseDto;
  label: string;
  memberCount: number;
  checkpoints: AttendanceCheckpointResponseDto[];
  members: Array<{
    memberId: number;
    name: string;
    profile: AttendancePlatformMemberProfileResponseDto;
    activityCard: {
      generationNumber: number;
      platform: SeminarPlatformResponseDto;
      role: string;
      status: 'ACTIVE' | 'INACTIVE';
    };
    records: Array<
      {
        checkpointId: number;
      } & SeminarAttendanceRecordResponseDto
    >;
  }>;
};
