import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import DeviceTokenRepository from '../domain/repositories/deviceTokenRepository';
import {container, TYPES} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

export interface SubscribeToTopicUseCaseProps {
  userId: string;
  topic: string;
}

class SubscribeToTopicUseCase
  implements UseCase<DataState<any>, SubscribeToTopicUseCaseProps>
{
  private readonly deviceTokenRepository: DeviceTokenRepository;
  private readonly authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.deviceTokenRepository = container.get<DeviceTokenRepository>(
      TYPES.DeviceTokenRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    userId,
    topic,
  }: SubscribeToTopicUseCaseProps): Promise<DataState<any>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return await this.deviceTokenRepository.subscribeToTopic({
        userId: userId,
        accessToken: accessToken,
        topic: topic,
      });
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default SubscribeToTopicUseCase;
