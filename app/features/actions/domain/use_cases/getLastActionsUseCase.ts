import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import ActionsRepository from '../repositories/ActionsRepository';
import {APILastAction} from '@app/features/actions/data/models/apiLastAction';

interface Props {
  accountId: string;
  page: number;
  size: number;
  filter?: string;
}

@injectable()
class GetLastActionsUseCase
  implements UseCase<DataState<APILastAction>, Props>
{
  private repository: ActionsRepository;
  private authTokenManagementService: AuthTokenManagementService;
  constructor() {
    this.repository = container.get<ActionsRepository>(TYPES.ActionsRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    accountId,
    page,
    size,
    filter,
  }: Props): Promise<DataState<APILastAction>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return this.repository.getLastActions(
        accountId,
        accessToken,
        page,
        size,
        filter,
      );
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default GetLastActionsUseCase;
