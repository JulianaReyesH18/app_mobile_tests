import {TYPES, container} from '@app/common/inversify.config';
import {
  DataFailed,
  DataState,
  DataSuccess,
} from '@app/common/resources/DataState';
import {injectable} from 'inversify';
import ActionsDataSource from '../../domain/data_sources/ActionsDataSource';
import ActionsRepository from '../../domain/repositories/ActionsRepository';
import {APILastAction} from '../models/apiLastAction';

@injectable()
class ActionsRepositoryImpl implements ActionsRepository {
  private dataSource: ActionsDataSource;

  constructor() {
    this.dataSource = container.get<ActionsDataSource>(TYPES.ActionsDataSource);
  }

  async getLastActions(
    accountUuid: string,
    accessToken: string,
    page: number,
    size: number,
    filter?: string,
  ): Promise<DataState<APILastAction>> {
    const result = await this.dataSource.getLastActions(
      accountUuid,
      accessToken,
      page,
      size,
      filter,
    );

    if (result instanceof DataSuccess<APILastAction>) {
      const data = result.data;
      return new DataSuccess(data);
    }
    return new DataFailed(result.error!);
  }
}

export default ActionsRepositoryImpl;
