import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {TYPES, container} from '@app/common/inversify.config';
import {injectable} from 'inversify';
import {ProposalRepository} from '@app/features/proposals/domain/repositories/ProposalRepository';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {ApiDeleteFeedbackResponse} from '../entities/ProposalFeedbackConversation';

export interface DeleteFeedbackUseCaseParams {
  proposalId: string;
}

@injectable()
class DeleteFeedbackUseCase
  implements
    UseCase<DataState<ApiDeleteFeedbackResponse>, DeleteFeedbackUseCaseParams>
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
  }: DeleteFeedbackUseCaseParams): Promise<
    DataState<ApiDeleteFeedbackResponse>
  > {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.deleteFeedback({accessToken, proposalId});
  }
}

export default DeleteFeedbackUseCase;
