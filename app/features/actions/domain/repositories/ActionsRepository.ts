import {DataState} from '@app/common/resources/DataState';
import {APILastAction} from '@app/features/actions/data/models/apiLastAction';

interface ActionsRepository {
  getLastActions(
    accountUuid: string,
    accessToken: string,
    page: number,
    size: number,
    filter?: string,
  ): Promise<DataState<APILastAction>>;
}

export default ActionsRepository;
