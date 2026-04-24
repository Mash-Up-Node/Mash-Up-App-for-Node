import { useNavigate } from '@solidjs/router';
import { routes } from './routes';

export function useBackNavigation(fallbackPath: string = routes.seminar) {
  const navigate = useNavigate();

  return () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate(fallbackPath, { replace: true });
  };
}
