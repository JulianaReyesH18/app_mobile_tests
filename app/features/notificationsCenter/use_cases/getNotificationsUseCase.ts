import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {NotificationsRepository} from '../domain/repositories/notificationsRepository';
import {ApiNotificationsResponse} from '../data/models/apiNotifications';

interface Props {
  page: number;
  size: number;
  accountUuid: string;
}

@injectable()
class GetNotificationsUseCase
  implements UseCase<DataState<ApiNotificationsResponse>, Props>
{
  private repository: NotificationsRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<NotificationsRepository>(
      TYPES.NotificationsRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    page,
    size,
    accountUuid,
  }: Props): Promise<DataState<ApiNotificationsResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();
      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return await this.repository.getNotifications({
        accessToken,
        accountUuid,
        page,
        size,
      });
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default GetNotificationsUseCase;
