import { Navigate, Route } from '@solidjs/router';
import {
  AttendanceOverviewRoute,
  AttendancePlatformRoute,
} from '../pages/attendance/AttendanceRoutes';
import { BirthdayRoute } from '../pages/birthday/BirthdayRoutes';
import { CarrotRoute } from '../pages/carrot/CarrotRoutes';
import { LoginRoute } from '../pages/login/LoginRoutes';
import {
  ActivityCardEditRoute,
  ActivityCardPreviewRoute,
  MyPageHomeRoute,
  MyPageRoutes,
} from '../pages/mypage/MyPageRoutes';
import {
  MascotHomeRoute,
  MascotMissionRoute,
  MascotRoutes,
} from '../pages/mascot/MascotRoutes';
import { MoreRoute } from '../pages/more/MoreRoutes';
import {
  ScheduleDetailRoute,
  SeminarRoute,
} from '../pages/seminar/SeminarRoutes';
import { routes } from './navigation/routes';

export function AppRoutes() {
  return (
    <>
      <Route path={routes.login} component={LoginRoute} />
      <Route path={routes.seminar} component={SeminarRoute} />
      <Route path="/seminar/:scheduleId" component={ScheduleDetailRoute} />
      <Route
        path="/seminar/:scheduleId/attendance"
        component={AttendanceOverviewRoute}
      />
      <Route
        path="/seminar/:scheduleId/attendance/:platformId"
        component={AttendancePlatformRoute}
      />
      <Route path={routes.more} component={MoreRoute} />
      <Route path={routes.carrot} component={CarrotRoute} />
      <Route path={routes.birthday} component={BirthdayRoute} />
      <Route path={routes.mypage} component={MyPageRoutes}>
        <Route path="/" component={MyPageHomeRoute} />
        <Route path="/card" component={ActivityCardPreviewRoute} />
        <Route path="/card/edit" component={ActivityCardEditRoute} />
      </Route>
      <Route path={routes.mascot} component={MascotRoutes}>
        <Route path="/" component={MascotHomeRoute} />
        <Route path="/mission" component={MascotMissionRoute} />
      </Route>
      <Route path="*all" component={() => <Navigate href={routes.login} />} />
    </>
  );
}
