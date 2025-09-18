import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {TYPES, container} from '@app/common/inversify.config';
import {injectable} from 'inversify';
import {ProposalStateUpdateEntity} from '@app/features/proposals/domain/entities/ProposalStateUpdate';
import {ProposalRepository} from '@app/features/proposals/domain/repositories/ProposalRepository';
import {ProposalState} from '@app/features/proposals/domain/entities/Proposal';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

export interface UpdateProposalStateUseCaseParams {
  proposalId: string;
  targetState: ProposalState;
}

@injectable()
class UpdateProposalStateUseCase
  implements
    UseCase<
      DataState<ProposalStateUpdateEntity>,
      UpdateProposalStateUseCaseParams
    >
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
    proposalId,
    targetState,
  }: UpdateProposalStateUseCaseParams): Promise<
    DataState<ProposalStateUpdateEntity>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.updateStatus({
      accessToken,
      proposalId,
      targetState,
    });
  }
}

export default UpdateProposalStateUseCase;
