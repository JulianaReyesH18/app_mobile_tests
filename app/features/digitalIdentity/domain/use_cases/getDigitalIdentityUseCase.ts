import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {DigitalIdentityEntity} from '../entities/digitalIdentityEntity';
import {DigitalIdentityRepository} from '../repositories/digitalIdentityRepository';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

interface Props {
  accountId: string;
}

@injectable()
class GetDigitalIdentityUseCase
  implements UseCase<DataState<DigitalIdentityEntity>, Props>
{
  private repository: DigitalIdentityRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<DigitalIdentityRepository>(
      TYPES.DigitalIdentityRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({accountId}: Props): Promise<DataState<DigitalIdentityEntity>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      const data = await this.repository.getDigitalIdentity(
        accountId,
        accessToken,
      );

      return data;
    } catch (error) {
      console.log('error', error);
      return new DataFailed('Error');
    }
  }
}

export default GetDigitalIdentityUseCase;
