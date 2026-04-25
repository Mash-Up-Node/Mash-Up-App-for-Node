import { authHandlers } from './handlers/auth';
import { carrotHandlers } from './handlers/carrot';
import { mascotHandlers } from './handlers/mascot';
import { mypageHandlers } from './handlers/mypage';

export const handlers = [
  ...authHandlers,
  ...mypageHandlers,
  ...carrotHandlers,
  ...mascotHandlers,
];
