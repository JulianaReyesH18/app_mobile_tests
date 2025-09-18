import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import DeviceTokenRepository from '../domain/repositories/deviceTokenRepository';
import {container, TYPES} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

interface RemoveDeviceTokenUseCaseProps {
  userId: string;
  deviceToken: string;
}

class RemoveDeviceTokenUseCase
  implements UseCase<DataState<any>, RemoveDeviceTokenUseCaseProps>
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
    deviceToken,
  }: RemoveDeviceTokenUseCaseProps): Promise<DataState<any>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    const response = await this.deviceTokenRepository.remove({
      userId,
      deviceToken,
      accessToken,
    });
    return response;
  }
}

export default RemoveDeviceTokenUseCase;
