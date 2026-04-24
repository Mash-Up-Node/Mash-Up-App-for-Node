import { routes } from '../../app/navigation/routes';
import { useBackNavigation } from '../../app/navigation/useBackNavigation';
import { useAppServices } from '../../app/providers/AppServicesProvider';
import { upcomingBirthdays } from '../../shared/mocks/demo-data';
import { BirthdayPage } from './BirthdayPage';

export function BirthdayRoute() {
  const goBack = useBackNavigation(routes.more);
  const { showFlash } = useAppServices();

  return (
    <BirthdayPage
      birthdays={upcomingBirthdays}
      onBack={goBack}
      onSendMessage={(person, message) =>
        showFlash(
          'success',
          `${person.name}님에게 메시지를 남겼어요. ${message.length}자 전달 완료!`,
        )
      }
    />
  );
}
