import {DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalRepository} from '../repositories/ProposalRepository';
import {TYPES, container} from '@app/common/inversify.config';
import {ProposalEntity} from '../entities/Proposal';
import {injectable} from 'inversify';

interface Props {
  proposalUuid: string;
  accessToken: string;
}

@injectable()
class GetProposalByIdUseCase
  implements UseCase<DataState<ProposalEntity>, Props>
{
  private repository: ProposalRepository;
  constructor() {
    this.repository = container.get<ProposalRepository>(
      TYPES.ProposalRepository,
    );
  }

  async execute({
    proposalUuid,
    accessToken,
  }: Props): Promise<DataState<ProposalEntity>> {
    return this.repository.getProposalById(proposalUuid, accessToken);
  }
}

export default GetProposalByIdUseCase;
