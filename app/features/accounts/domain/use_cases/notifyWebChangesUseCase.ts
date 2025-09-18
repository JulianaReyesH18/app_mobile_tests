import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import UserRepository from '../../../users/domain/repositories/UserRepository';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

export interface NotifyWebChangesUseCaseParams {
  accountUuid: string;
}

@injectable()
class NotifyWebChangesUseCase
  implements
    UseCase<DataState<{message: string}>, NotifyWebChangesUseCaseParams>
{
  private repository: UserRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<UserRepository>(TYPES.UserRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    accountUuid,
  }: NotifyWebChangesUseCaseParams): Promise<DataState<{message: string}>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }
    return this.repository.notifyWebChanges(accessToken, accountUuid);
  }
}
export default NotifyWebChangesUseCase;
