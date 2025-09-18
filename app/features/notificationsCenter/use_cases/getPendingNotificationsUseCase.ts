import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {ApiPendingNotificationResponse} from '../data/models/apiNotifications';
import {NotificationsRepository} from '../domain/repositories/notificationsRepository';

interface Props {
  accountUuid: string;
}

@injectable()
class GetPendingNotificationsUseCase
  implements UseCase<DataState<ApiPendingNotificationResponse>, Props>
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
    accountUuid,
  }: Props): Promise<DataState<ApiPendingNotificationResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return await this.repository.getPendingNotifications({
        accessToken,
        accountUuid,
      });
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default GetPendingNotificationsUseCase;
