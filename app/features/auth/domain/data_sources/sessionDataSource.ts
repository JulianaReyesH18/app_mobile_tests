import {AuthenticatedUserEntity} from '../entities/authenticatedUser';

interface SessionDataSource {
  saveSession(authenticatedUser: AuthenticatedUserEntity): Promise<boolean>;

  getSession(): Promise<AuthenticatedUserEntity | null>;

  deleteSession(): Promise<void>;
}

export type {SessionDataSource};
