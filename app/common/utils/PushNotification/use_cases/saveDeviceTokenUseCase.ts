import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import DeviceTokenRepository from '../domain/repositories/deviceTokenRepository';
import {container, TYPES} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

export interface UpdateDeviceTokenUseCaseProps {
  userId: string;
  deviceToken: string;
}

class SaveDeviceTokenUseCase
  implements UseCase<DataState<any>, UpdateDeviceTokenUseCaseProps>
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
  }: UpdateDeviceTokenUseCaseProps): Promise<DataState<any>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return await this.deviceTokenRepository.save({
        accessToken,
        userId,
        deviceToken,
      });
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default SaveDeviceTokenUseCase;
