import { createSignal, onMount } from 'solid-js';
import type {
  FlashTone,
  MascotMission,
  MascotMissionGroup,
  MascotMissionRewardPopup,
  MascotSnapshot,
  MascotSurpriseMission,
} from '../../../app/types';
import { mascotApi } from '../api/client';
import {
  createFallbackMascotSnapshot,
  createFallbackMissionGroups,
  createMissionRewardPopup,
  mapAttendanceSnapshot,
  mapMascotSnapshot,
  mapMissionGroups,
} from '../api/mappers';

const MASCOT_PLATFORM = 'NODE' as const;

type UseMascotFeatureOptions = {
  showFlash: (tone: FlashTone, text: string) => void;
  openMissionPage: () => void;
  scrollToTop: () => void;
};

function findClaimableMission(
  groups: MascotMissionGroup[],
  missionId: string,
): MascotMission | undefined {
  return groups
    .flatMap((group) => group.missions)
    .find(
      (mission) => mission.id === missionId && mission.state === 'claimable',
    );
}

export function useMascotFeature(options: UseMascotFeatureOptions) {
  const [snapshot, setSnapshot] = createSignal<MascotSnapshot>(
    createFallbackMascotSnapshot(),
  );
  const [missionGroups, setMissionGroups] = createSignal<MascotMissionGroup[]>(
    createFallbackMissionGroups(),
  );
  const [surpriseMission, setSurpriseMission] =
    createSignal<MascotSurpriseMission | null>(null);
  const [attendanceSeq, setAttendanceSeq] = createSignal(2);
  const [rewardPopup, setRewardPopup] =
    createSignal<MascotMissionRewardPopup | null>(null);
  const [attendanceOpen, setAttendanceOpen] = createSignal(false);
  const [idleIndex, setIdleIndex] = createSignal(0);
  const [feedIndex, setFeedIndex] = createSignal(0);

  const refreshHome = async ({
    nextAttendanceSeq = attendanceSeq(),
    preserveMood = true,
  }: {
    nextAttendanceSeq?: number;
    preserveMood?: boolean;
  } = {}) => {
    const mashongResponse = await mascotApi.getMashong(MASCOT_PLATFORM);
    const popcornResponse = await mascotApi.getPopcorn(mashongResponse.data.id);
    const nextSnapshot = mapMascotSnapshot({
      mashong: mashongResponse.data,
      popcorn: popcornResponse.data,
      attendanceSeq: nextAttendanceSeq,
    });

    setSnapshot((current) =>
      preserveMood
        ? {
            ...nextSnapshot,
            roomMood: current.roomMood,
            speech: current.speech,
          }
        : nextSnapshot,
    );
  };

  const refreshMissions = async () => {
    const missionsResponse = await mascotApi.getMissions();

    setMissionGroups(mapMissionGroups(missionsResponse.data));
  };

  const refreshAll = async () => {
    await Promise.all([refreshHome(), refreshMissions()]);
  };

  const openAttendance = () => {
    setAttendanceOpen(true);
  };

  const closeAttendance = () => {
    setAttendanceOpen(false);
  };

  const confirmAttendance = async () => {
    try {
      const attendanceResponse = await mascotApi.checkAttendance();
      const attendance = attendanceResponse.data;

      setAttendanceSeq(attendance.attendanceSeq);
      setSnapshot((current) => mapAttendanceSnapshot(current, attendance));
      await refreshHome({ nextAttendanceSeq: attendance.attendanceSeq });

      if (!attendance.isChecked) {
        options.showFlash(
          'info',
          '오늘 받을 수 있는 출석 보상은 모두 받았어요.',
        );
      }
    } catch {
      options.showFlash('error', '출석 체크에 실패했어요.');
    } finally {
      setAttendanceOpen(false);
    }
  };

  const openMissionPage = () => {
    setAttendanceOpen(false);
    options.openMissionPage();
    void refreshMissions().catch(() => {
      options.showFlash('error', '미션 목록을 불러오지 못했어요.');
    });
    options.scrollToTop();
  };

  const tapMascot = () => {
    const nextIndex = idleIndex();
    const nextPhrase =
      snapshot().idlePhrases[nextIndex % snapshot().idlePhrases.length] ??
      snapshot().idlePhrases[0];

    if (!nextPhrase) {
      return;
    }

    setIdleIndex(nextIndex + 1);
    setSnapshot((current) => ({
      ...current,
      roomMood: nextPhrase.mood,
      speech: nextPhrase.text,
    }));
  };

  const feedMascot = async () => {
    if (snapshot().popcornOwned <= 0) {
      options.showFlash(
        'error',
        '팝콘이 없어요ㅠㅠ 미션을 하면 팝콘을 얻을 수 있어요!',
      );
      options.openMissionPage();
      options.scrollToTop();
      return;
    }

    const nextFeedIndex = feedIndex();
    const mashongId = snapshot().id;
    const nextPhrase =
      snapshot().feedPhrases[nextFeedIndex % snapshot().feedPhrases.length] ??
      snapshot().feedPhrases[0];

    setFeedIndex(nextFeedIndex + 1);
    setSnapshot((current) => ({
      ...current,
      popcornOwned: Math.max(current.popcornOwned - 1, 0),
      roomMood: nextPhrase?.mood ?? 'feeding',
      speech: nextPhrase?.text ?? current.speech,
    }));

    try {
      await mascotApi.feedPopcorn(mashongId, 1);
      await refreshHome();
      options.showFlash('info', '매숑이가 팝콘 1개를 냠냠했어요');
    } catch {
      void refreshHome().catch(() => {
        // Keep the optimistic UI state if refetch also fails.
      });
      options.showFlash('error', '팝콘 먹이기에 실패했어요.');
    }
  };

  const openMissionReward = (missionId: string) => {
    if (surpriseMission()?.id === missionId) {
      setRewardPopup({
        missionId,
        title: `매숑이에게 먹일\n팝콘 ${surpriseMission()!.rewardCount}알을 획득하셨어요!`,
        description: '깜짝 미션을 달성했어요.',
        rewardCount: surpriseMission()!.rewardCount,
        art: 'popcorn',
      });
      return;
    }

    const mission = findClaimableMission(missionGroups(), missionId);

    if (!mission) {
      return;
    }

    setRewardPopup(createMissionRewardPopup(mission));
  };

  const closeRewardPopup = () => {
    setRewardPopup(null);
  };

  const confirmRewardPopup = async () => {
    const popup = rewardPopup();

    if (!popup) {
      return;
    }

    if (surpriseMission()?.id === popup.missionId) {
      setSnapshot((current) => ({
        ...current,
        popcornOwned: current.popcornOwned + popup.rewardCount,
        missionPopcornCount: current.missionPopcornCount + popup.rewardCount,
      }));
      setSurpriseMission(null);
      setRewardPopup(null);
      return;
    }

    try {
      await mascotApi.claimMission(Number(popup.missionId));
      await refreshAll();
    } catch {
      options.showFlash('error', '미션 보상 수령에 실패했어요.');
    } finally {
      setRewardPopup(null);
    }
  };

  onMount(() => {
    void refreshAll().catch(() => {
      // Fallback data keeps the mascot feature usable while mock/real API is unavailable.
    });
  });

  return {
    snapshot,
    missionGroups,
    surpriseMission,
    rewardPopup,
    attendanceOpen,
    openAttendance,
    closeAttendance,
    confirmAttendance,
    openMissionPage,
    tapMascot,
    feedMascot,
    openMissionReward,
    closeRewardPopup,
    confirmRewardPopup,
    refreshHome,
    refreshMissions,
  };
}
