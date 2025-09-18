import {PRODLINE_SERVICE_URL} from '@app/common/constants/apiConstants';
import {DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {injectable} from 'inversify';
import ActionsDataSource from '../../domain/data_sources/ActionsDataSource';
import {APILastAction} from '../models/apiLastAction';

const proposalHttpHandler = new HttpRequestHandler(PRODLINE_SERVICE_URL);

@injectable()
class ApiActionsDataSourceImpl implements ActionsDataSource {
  async getLastActions(
    accountId: string,
    accessToken: string,
    page: number,
    size: number,
    filter?: string,
  ): Promise<DataState<APILastAction>> {
    const searchParamsObj: Record<string, string> = {
      page: page.toString(),
      size: size.toString(),
      filter: filter?.toString() ?? '',
    };

    const searchParams = new URLSearchParams(searchParamsObj).toString();

    return await proposalHttpHandler.get<APILastAction>(
      `/task-management/accounts/${accountId}/proposals/history?${searchParams}`,
      accessToken,
    );
  }
}

export {ApiActionsDataSourceImpl};
