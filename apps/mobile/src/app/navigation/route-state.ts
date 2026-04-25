export type RouteLoadState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export const routeLoading = <T>(): RouteLoadState<T> => ({
  status: 'loading',
});

export const routeSuccess = <T>(data: T): RouteLoadState<T> => ({
  status: 'success',
  data,
});

export const routeError = <T>(message: string): RouteLoadState<T> => ({
  status: 'error',
  message,
});

export function getRouteErrorMessage<T>(
  state: RouteLoadState<T>,
  fallbackMessage: string,
) {
  return state.status === 'error' ? state.message : fallbackMessage;
}
