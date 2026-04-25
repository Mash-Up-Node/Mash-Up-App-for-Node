import type {
  CarrotRankingEntry,
  CarrotRankingSnapshot,
} from '../../../app/types';
import type {
  DanggnPlatformResponseDto,
  GetDanggnRoundResponseDto,
} from '../api/contracts';

const platformLabelByValue: Record<DanggnPlatformResponseDto, string> = {
  DESIGN: 'Product Design',
  ANDROID: 'Android',
  iOS: 'iOS',
  WEB: 'Web',
  SPRING: 'Spring',
  NODE: 'Node',
};

function mapRankedEntry<TItem>(
  items: TItem[],
  mapper: (item: TItem, rank: number) => Omit<CarrotRankingEntry, 'rank'>,
): CarrotRankingEntry[] {
  return items.map((item, index) => ({
    rank: index + 1,
    ...mapper(item, index + 1),
  }));
}

export function mapCarrotRankingSnapshot(
  response: GetDanggnRoundResponseDto,
): CarrotRankingSnapshot {
  return {
    motto: '외로운 당근',
    myRank: response.meta.myRank,
    myScore: response.meta.myScore,
    myPlatformRank: response.meta.myTeamRank,
    myPlatformScore: response.meta.myTeamScore,
    crew: mapRankedEntry(response.rankings.crews, (item) => ({
      name: item.name,
      score: item.score,
    })),
    platform: mapRankedEntry(response.rankings.platforms, (item) => ({
      name: platformLabelByValue[item.platform],
      score: item.score,
    })),
  };
}
