import { authHandlers } from './handlers/auth';
import { mascotHandlers } from './handlers/mascot';

export const handlers = [...authHandlers, ...mascotHandlers];
