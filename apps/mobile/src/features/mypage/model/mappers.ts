import type {
  ActivityCardArtVariant,
  ActivityCardDraft,
  ActivityCardSnapshot,
  ActivityCardTheme,
  ActivityEntry,
  MyPageSnapshot,
  ProfileChip,
} from '../../../app/types';
import type {
  AttendanceScoreStatusResponseDto,
  GetMeResponseDto,
  GetScoreHistoriesResponseDto,
  MePlatformResponseDto,
  ScoreHistoryItemResponseDto,
} from '../api/contracts';

const platformLabelByValue: Record<MePlatformResponseDto, string> = {
  DESIGN: 'Product Design',
  ANDROID: 'Android',
  iOS: 'iOS',
  WEB: 'Web',
  SPRING: 'Spring',
  NODE: 'Node',
};

const platformThemeByValue: Record<MePlatformResponseDto, ActivityCardTheme> = {
  DESIGN: 'violet',
  ANDROID: 'green',
  iOS: 'crimson',
  WEB: 'blue',
  SPRING: 'teal',
  NODE: 'gold',
};

const platformArtByValue: Record<
  MePlatformResponseDto,
  ActivityCardArtVariant
> = {
  DESIGN: 'sunglasses',
  ANDROID: 'frog-hat',
  iOS: 'apple',
  WEB: 'goggle',
  SPRING: 'leaf-cap',
  NODE: 'creature',
};

const statusLabelByValue = {
  ACTIVE: '활동 중',
  INACTIVE: '비활성',
} satisfies Record<GetMeResponseDto['activity']['status'], string>;

const scoreStatusView = {
  ATTENDED: {
    label: '출석',
    tone: 'attend',
    icon: 'attend',
  },
  LATE: {
    label: '지각',
    tone: 'miss',
    icon: 'late',
  },
  ABSENT: {
    label: '결석',
    tone: 'miss',
    icon: 'absent',
  },
} satisfies Record<
  AttendanceScoreStatusResponseDto,
  Pick<ActivityEntry, 'tone' | 'icon'> & { label: string }
>;

function formatShortDate(date: string | null) {
  if (!date) {
    return '';
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  const year = String(parsed.getFullYear()).slice(2);
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const day = String(parsed.getDate()).padStart(2, '0');

  return `${year}.${month}.${day}`;
}

function mapSocialLabel(key: keyof GetMeResponseDto['socialLinks']) {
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

function createIntroChips(profile: GetMeResponseDto): ProfileChip[] {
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

  if (profile.region) {
    chips.push({ label: profile.region });
  }

  for (const key of Object.keys(profile.socialLinks) as Array<
    keyof GetMeResponseDto['socialLinks']
  >) {
    if (profile.socialLinks[key]) {
      chips.push({ icon: 'link', label: mapSocialLabel(key) });
    }
  }

  return chips;
}

export function createActivityCardFromProfile(
  profile: GetMeResponseDto,
): ActivityCardSnapshot {
  const platform = profile.activity.platform;

  return {
    id: `generation-${profile.currentGeneration.number}`,
    generationLabel: `${profile.currentGeneration.number}기`,
    statusLabel: statusLabelByValue[profile.activity.status],
    theme: platformThemeByValue[platform],
    artVariant: platformArtByValue[platform],
    chips: [platformLabelByValue[platform]],
  };
}

export function createEditableCardFromProfile(
  profile: GetMeResponseDto,
): ActivityCardDraft {
  return {
    generationLabel: `${profile.currentGeneration.number}기`,
    platformLabel:
      profile.jobTitle ?? platformLabelByValue[profile.activity.platform],
    projectTeamLabel: null,
    roleLabel: null,
  };
}

export function mapMyPageSnapshot(profile: GetMeResponseDto): MyPageSnapshot {
  const activityCard = createActivityCardFromProfile(profile);

  return {
    nickname: profile.name,
    intro: {
      birthLabel: formatShortDate(profile.birthday),
      bio: profile.bio ?? undefined,
      chips: createIntroChips(profile),
    },
    score: profile.activityScore,
    historyGenerationLabel: `${profile.currentGeneration.number}기`,
    activityCards: [activityCard],
    editableCard: createEditableCardFromProfile(profile),
  };
}

function mapScoreHistoryItem(item: ScoreHistoryItemResponseDto): ActivityEntry {
  const view = scoreStatusView[item.status];
  const dateLabel = formatShortDate(item.checkedAt);
  const subtitle = [
    dateLabel || '미체크',
    `${item.roundNo}차 ${item.seminarTitle}`,
  ].join(' | ');

  return {
    title: `전체 세미나 ${view.label}`,
    subtitle,
    points: item.scoreDelta,
    total: `${item.scoreDelta}점`,
    tone: view.tone,
    icon: view.icon,
  };
}

export function mapScoreHistories(
  response: GetScoreHistoriesResponseDto,
): ActivityEntry[] {
  return response.items.map(mapScoreHistoryItem);
}

export { platformLabelByValue as mypagePlatformLabelByValue };
