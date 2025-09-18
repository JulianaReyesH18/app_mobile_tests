import {TYPES, container} from '@app/common/inversify.config';

import {injectable} from 'inversify';
import {SessionDataSource} from '../../domain/data_sources/sessionDataSource';
import {AuthenticatedUserEntity} from '../../domain/entities/authenticatedUser';
import {SessionRepository} from '../../domain/repositories/sessionRepository';

@injectable()
class SessionRepositoryImpl implements SessionRepository {
  private dataSource: SessionDataSource;

  constructor() {
    this.dataSource = container.get<SessionDataSource>(TYPES.SessionDataSource);
  }

  saveSession(authenticatedUser: AuthenticatedUserEntity): Promise<boolean> {
    return this.dataSource.saveSession(authenticatedUser);
  }
  getSession(): Promise<AuthenticatedUserEntity | null> {
    return this.dataSource.getSession();
  }
  deleteSession(): Promise<void> {
    return this.dataSource.deleteSession();
  }
}

export {SessionRepositoryImpl};
