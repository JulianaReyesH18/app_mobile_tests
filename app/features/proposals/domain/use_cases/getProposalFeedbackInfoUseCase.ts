import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalRepository} from '../repositories/ProposalRepository';
import {TYPES, container} from '@app/common/inversify.config';
import {injectable} from 'inversify';
import {ProposalFeedbackInfoEntity} from '@app/features/proposals/domain/entities/ProposalFeedbackInfo';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

interface Props {
  proposalId: string;
}

@injectable()
class GetProposalFeedbackInfoUseCase
  implements UseCase<DataState<ProposalFeedbackInfoEntity>, Props>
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
  }: Props): Promise<DataState<ProposalFeedbackInfoEntity>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.getFeedbackInfo({proposalId, accessToken});
  }
}

export default GetProposalFeedbackInfoUseCase;
