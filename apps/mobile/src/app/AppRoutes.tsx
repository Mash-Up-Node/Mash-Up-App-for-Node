import { Navigate, Route, useLocation } from '@solidjs/router';
import type { JSX } from 'solid-js';
import {
  AttendanceOverviewRoute,
  AttendancePlatformRoute,
} from '../pages/attendance/AttendanceRoutes';
import { BirthdayRoute } from '../pages/birthday/BirthdayRoutes';
import { CarrotRoute } from '../pages/carrot/CarrotRoutes';
import { LoginRoute, SignupCodeRoute } from '../pages/login/LoginRoutes';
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
import { SettingsRoute } from '../pages/settings/SettingsRoutes';
import { routes } from './navigation/routes';
import { useAuth } from './providers/AuthProvider';

function RequireAuth(props: { children: JSX.Element }) {
  const auth = useAuth();
  const location = useLocation();

  if (!auth.isAuthenticated()) {
    return (
      <Navigate
        href={auth.isSignupRequired() ? routes.signup : routes.login}
        state={{ from: location.pathname }}
      />
    );
  }

  return <>{props.children}</>;
}

function RequireSignup(props: { children: JSX.Element }) {
  const auth = useAuth();

  if (auth.isAuthenticated()) {
    return <Navigate href={routes.seminar} />;
  }

  if (!auth.isSignupRequired()) {
    return <Navigate href={routes.login} />;
  }

  return <>{props.children}</>;
}

export function AppRoutes() {
  return (
    <>
      <Route path={routes.login} component={LoginRoute} />
      <Route path={routes.naverCallback} component={LoginRoute} />
      <Route
        path={routes.signup}
        component={() => (
          <RequireSignup>
            <SignupCodeRoute />
          </RequireSignup>
        )}
      />
      <Route
        path={routes.seminar}
        component={() => (
          <RequireAuth>
            <SeminarRoute />
          </RequireAuth>
        )}
      />
      <Route
        path="/seminar/:scheduleId"
        component={() => (
          <RequireAuth>
            <ScheduleDetailRoute />
          </RequireAuth>
        )}
      />
      <Route
        path="/seminar/:scheduleId/attendance"
        component={() => (
          <RequireAuth>
            <AttendanceOverviewRoute />
          </RequireAuth>
        )}
      />
      <Route
        path="/seminar/:scheduleId/attendance/:platformId"
        component={() => (
          <RequireAuth>
            <AttendancePlatformRoute />
          </RequireAuth>
        )}
      />
      <Route
        path={routes.more}
        component={() => (
          <RequireAuth>
            <MoreRoute />
          </RequireAuth>
        )}
      />
      <Route
        path={routes.settings}
        component={() => (
          <RequireAuth>
            <SettingsRoute />
          </RequireAuth>
        )}
      />
      <Route
        path={routes.carrot}
        component={() => (
          <RequireAuth>
            <CarrotRoute />
          </RequireAuth>
        )}
      />
      <Route
        path={routes.birthday}
        component={() => (
          <RequireAuth>
            <BirthdayRoute />
          </RequireAuth>
        )}
      />
      <Route
        path={routes.mypage}
        component={(props) => (
          <RequireAuth>
            <MyPageRoutes {...props} />
          </RequireAuth>
        )}
      >
        <Route path="/" component={MyPageHomeRoute} />
        <Route path="/card" component={ActivityCardPreviewRoute} />
        <Route path="/card/edit" component={ActivityCardEditRoute} />
      </Route>
      <Route
        path={routes.mascot}
        component={(props) => (
          <RequireAuth>
            <MascotRoutes {...props} />
          </RequireAuth>
        )}
      >
        <Route path="/" component={MascotHomeRoute} />
        <Route path="/mission" component={MascotMissionRoute} />
      </Route>
      <Route path="*all" component={() => <Navigate href={routes.login} />} />
    </>
  );
}
