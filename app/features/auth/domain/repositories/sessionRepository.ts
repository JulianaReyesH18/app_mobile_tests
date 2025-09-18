import {AuthenticatedUserEntity} from '../entities/authenticatedUser';

interface SessionRepository {
  saveSession(authenticatedUser: AuthenticatedUserEntity): Promise<boolean>;

  getSession(): Promise<AuthenticatedUserEntity | null>;

  deleteSession(): Promise<void>;
}

export type {SessionRepository};
