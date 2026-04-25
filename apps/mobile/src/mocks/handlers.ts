import { authHandlers } from './handlers/auth';
import { carrotHandlers } from './handlers/carrot';
import { mascotHandlers } from './handlers/mascot';
import { mypageHandlers } from './handlers/mypage';
import { seminarHandlers } from './handlers/seminar';

export const handlers = [
  ...authHandlers,
  ...mypageHandlers,
  ...seminarHandlers,
  ...carrotHandlers,
  ...mascotHandlers,
];
