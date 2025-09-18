import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {UserEntity} from '../entities/User';
import UserRepository from '../repositories/UserRepository';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

@injectable()
class GetMyDataUseCase implements UseCase<DataState<UserEntity>, string> {
  private repository: UserRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<UserRepository>(TYPES.UserRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(): Promise<DataState<UserEntity>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.getMyData(accessToken);
  }

  async notifyWebChanges(
    accountUuid: string,
  ): Promise<DataState<{message: string}>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.notifyWebChanges(accessToken, accountUuid);
  }
}
export default GetMyDataUseCase;
