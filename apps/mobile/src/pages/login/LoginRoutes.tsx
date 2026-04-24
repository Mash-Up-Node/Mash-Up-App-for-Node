import { useNavigate } from '@solidjs/router';
import { routes } from '../../app/navigation/routes';
import { useProfile } from '../../app/providers/ProfileProvider';
import { LoginPage } from './LoginPage';

export function LoginRoute() {
  const navigate = useNavigate();
  const profile = useProfile();

  return (
    <LoginPage
      nickname={profile.nickname()}
      platform={profile.platform()}
      studyKey={profile.studyKey()}
      onNicknameInput={profile.setNickname}
      onPlatformInput={profile.setPlatform}
      onStudyKeyInput={profile.setStudyKey}
      onStart={() => navigate(routes.seminar, { replace: true })}
    />
  );
}
