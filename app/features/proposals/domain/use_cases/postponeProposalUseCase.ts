import {TYPES, container} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalRepository} from '@app/features/proposals/domain/repositories/ProposalRepository';
import {injectable} from 'inversify';

export interface PostponeProposalUseCaseParams {
  proposalUuid: string;
  daysToPostpone: number;
}

@injectable()
class PostponeProposalUseCase
  implements UseCase<DataState<void>, PostponeProposalUseCaseParams>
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

  async execute({
    proposalUuid,
    daysToPostpone,
  }: PostponeProposalUseCaseParams): Promise<DataState<any>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.postponeProposal({
      proposalId: proposalUuid,
      daysToPostpone,
      accessToken,
    });
  }
}

export default PostponeProposalUseCase;
