import { useNavigate } from '@solidjs/router';
import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import { moreMenuItems } from '../../shared/mocks/demo-data';
import { MorePage } from './MorePage';

export function MoreRoute() {
  const navigate = useNavigate();
  const goBack = useBackNavigation(routes.seminar);
  const { showFlash } = useAppServices();

  return (
    <MorePage
      items={moreMenuItems}
      onBack={goBack}
      onSelect={(key) => {
        switch (key) {
          case 'carrot':
            navigate(routes.carrot);
            return;
          case 'birthday':
            showFlash('info', '생일 축하 페이지는 다음 단계에서 열어둘게요.');
            return;
          case 'mascot':
            navigate(routes.mascot, {
              state: { openAttendance: true },
            });
            return;
          case 'notifications':
            showFlash('info', '알림함은 다음 단계에서 연결할게요.');
            return;
          case 'settings':
            navigate(routes.settings);
        }
      }}
    />
  );
}
