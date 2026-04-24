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
            navigate(routes.birthday);
            return;
          case 'mascot':
            navigate(routes.mascot, {
              state: { openAttendance: true },
            });
            return;
          case 'notifications':
            showFlash(
              'info',
              '알림 설정은 네이티브 설정 화면과 이어서 붙일 수 있어요.',
            );
            return;
          case 'settings':
            showFlash('info', '설정 화면은 다음 단계에서 확장할게요.');
        }
      }}
    />
  );
}
