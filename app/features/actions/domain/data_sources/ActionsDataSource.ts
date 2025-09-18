import {DataState} from '@app/common/resources/DataState';
import {APILastAction} from '../../data/models/apiLastAction';

interface ActionsDataSource {
  getLastActions(
    accountUuid: string,
    accessToken: string,
    page: number,
    size: number,
    filter?: string,
  ): Promise<DataState<APILastAction>>;
}

export default ActionsDataSource;
