import type { MascotMissionGroup, MascotSnapshot } from '../../../app/types';
import { mascotApi } from '../api/client';
import type {
  CheckAttendanceResponseDto,
  MashongPlatform,
} from '../api/contracts';
import {
  DEFAULT_ATTENDANCE_SEQ,
  DEFAULT_MASCOT_PLATFORM,
  mapAttendanceSnapshot,
  mapMascotSnapshot,
  mapMissionGroups,
} from './mappers';

export type FetchMascotHomeOptions = {
  platform?: MashongPlatform;
  attendanceSeq?: number;
};

export type MascotHomeResult = {
  snapshot: MascotSnapshot;
  attendanceSeq: number;
};

export type CheckMascotAttendanceResult = {
  attendance: CheckAttendanceResponseDto;
  snapshot: MascotSnapshot;
};

export async function fetchMascotHome({
  platform = DEFAULT_MASCOT_PLATFORM,
  attendanceSeq = DEFAULT_ATTENDANCE_SEQ,
}: FetchMascotHomeOptions = {}): Promise<MascotHomeResult> {
  const mashongResponse = await mascotApi.getMashong({ platform });
  const popcornResponse = await mascotApi.getPopcorn({
    mashongId: mashongResponse.data.id,
  });

  return {
    attendanceSeq,
    snapshot: mapMascotSnapshot({
      mashong: mashongResponse.data,
      popcorn: popcornResponse.data,
      attendanceSeq,
    }),
  };
}

export async function fetchMascotMissionGroups(): Promise<
  MascotMissionGroup[]
> {
  const missionsResponse = await mascotApi.getMissions();

  return mapMissionGroups(missionsResponse.data);
}

export async function checkMascotAttendance(
  currentSnapshot: MascotSnapshot,
): Promise<CheckMascotAttendanceResult> {
  const attendanceResponse = await mascotApi.checkAttendance();
  const attendance = attendanceResponse.data;

  return {
    attendance,
    snapshot: mapAttendanceSnapshot(currentSnapshot, attendance),
  };
}

export async function feedMascotPopcorn({
  mashongId,
  popcorn,
}: {
  mashongId: number;
  popcorn: number;
}) {
  await mascotApi.feedPopcorn({ mashongId, popcorn });
}

export async function claimMascotMission(missionId: string) {
  await mascotApi.claimMission({ missionId: Number(missionId) });
}
