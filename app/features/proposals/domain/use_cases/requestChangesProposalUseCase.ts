import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalRepository} from '../repositories/ProposalRepository';
import {TYPES, container} from '@app/common/inversify.config';
import {injectable} from 'inversify';
import {ProposalChangeRequestEntity} from '../entities/ProposalChangeRequest';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';

export interface RequestChangesProposalUseCaseParams<T = any> {
  proposalUuid: string;
  imageBase64?: string;
  textualDescription?: string;
  additionalContent?: T;
}

@injectable()
class RequestChangesProposalUseCase
  implements
    UseCase<
      DataState<ProposalChangeRequestEntity>,
      RequestChangesProposalUseCaseParams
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

  async execute(
    props: RequestChangesProposalUseCaseParams,
  ): Promise<DataState<ProposalChangeRequestEntity>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.requestChange({accessToken, ...props});
  }
}

export default RequestChangesProposalUseCase;
