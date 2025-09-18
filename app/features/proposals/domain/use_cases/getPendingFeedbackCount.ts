import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalRepository} from '../repositories/ProposalRepository';
import {TYPES, container} from '@app/common/inversify.config';
import {injectable} from 'inversify';
import {ProposalCount} from '@app/features/proposals/domain/entities/ProposalCount';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {PendingFeedbackCount} from '@app/features/proposals/domain/entities/PendingFeedbackCount';

interface Params {
  accountId: string;
}

@injectable()
class GetPendingFeedbackProposalCountUseCase
  implements UseCase<DataState<ProposalCount>, Params>
{
  private repository: ProposalRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<ProposalRepository>(
      TYPES.ProposalRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({accountId}: Params): Promise<DataState<PendingFeedbackCount>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      throw new DataFailed('Token is not valid');
    }

    const response = await this.repository.getPendingProposalsFeedbackCount({
      accountId,
      accessToken,
    });

    if (response instanceof DataFailed) {
      throw new DataFailed(response.error);
    }

    return response;
  }
}

export default GetPendingFeedbackProposalCountUseCase;
