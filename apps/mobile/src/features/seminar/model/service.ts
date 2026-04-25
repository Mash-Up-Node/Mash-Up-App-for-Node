import type {
  AttendanceOverviewSnapshot,
  AttendancePlatformDetail,
  AttendancePlatformId,
  ScheduleDetail,
  ScheduleGroup,
  WeeklyScheduleCard,
} from '../../../app/types';
import { seminarApi } from '../api/client';
import {
  mapAttendanceOverview,
  mapAttendancePlatformDetail,
  mapScheduleDetail,
  mapScheduleGroups,
  mapWeeklySchedule,
} from './mappers';

export type FetchSeminarHomeResult = {
  daysUntilNextSeminar: number;
  weeklySchedule: WeeklyScheduleCard | null;
  scheduleGroups: ScheduleGroup[];
};

export async function fetchSeminarHome(): Promise<FetchSeminarHomeResult> {
  function wait(ms: number) {
    return new Promise<void>((resolve) => {
      setTimeout(resolve, ms);
    });
  }
  await wait(1000);
  const [weeklyResponse, seminarsResponse] = await Promise.all([
    seminarApi.getWeekly(),
    seminarApi.getSeminars(),
  ]);

  return {
    daysUntilNextSeminar: weeklyResponse.data.daysUntilNextSeminar,
    weeklySchedule: mapWeeklySchedule(weeklyResponse.data),
    scheduleGroups: mapScheduleGroups(seminarsResponse.data),
  };
}

export async function fetchScheduleDetail(
  seminarId: string,
): Promise<ScheduleDetail> {
  const response = await seminarApi.getSeminarDetail({ seminarId });

  return mapScheduleDetail(response.data);
}

export async function fetchAttendanceOverview(
  seminarId: string,
): Promise<AttendanceOverviewSnapshot> {
  const response = await seminarApi.getAttendancePlatforms({ seminarId });

  return mapAttendanceOverview(response.data);
}

export async function fetchAttendancePlatformDetail(
  seminarId: string,
  platformId: AttendancePlatformId,
): Promise<AttendancePlatformDetail> {
  const response = await seminarApi.getAttendancePlatformMembers({
    seminarId,
    platformId,
  });

  return mapAttendancePlatformDetail(response.data);
}
