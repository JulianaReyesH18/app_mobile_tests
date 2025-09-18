import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {TYPES, container} from '@app/common/inversify.config';
import BriefRepository from '../domain/repositories/briefRepository';
import {ApiBriefResponse} from '@app/features/brief/data/models/apiBrief';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

interface GetBriefUseCaseParams {
  accountUuid: string;
}

@injectable()
class GetBriefUseCase
  implements UseCase<DataState<ApiBriefResponse>, GetBriefUseCaseParams>
{
  private readonly repository: BriefRepository;
  private readonly authTokenManagementService: AuthTokenManagementService;
  constructor() {
    this.repository = container.get<BriefRepository>(TYPES.BriefRepository);
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(
    params: GetBriefUseCaseParams,
  ): Promise<DataState<ApiBriefResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return await this.repository.getBrief({
        accountUuid: params.accountUuid,
        accessToken,
      });
    } catch (error) {
      return new DataFailed(`Failed to get brief: ${error}`);
    }
  }
}

export default GetBriefUseCase;
