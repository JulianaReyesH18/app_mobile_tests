import {DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {ProposalRepository} from '../repositories/ProposalRepository';
import {TYPES, container} from '@app/common/inversify.config';
import {APIProposals, ProposalEntity} from '../entities/Proposal';
import {injectable} from 'inversify';

interface Props {
  accountId: string;
  accessToken: string;
  page?: number;
  size?: number;
}

@injectable()
class GetAccountProposalsUseCase
  implements UseCase<DataState<ProposalEntity[] | APIProposals>, Props>
{
  private repository: ProposalRepository;
  constructor() {
    this.repository = container.get<ProposalRepository>(
      TYPES.ProposalRepository,
    );
  }

  async execute({
    accountId,
    accessToken,
    page,
    size,
  }: Props): Promise<DataState<ProposalEntity[] | APIProposals>> {
    return this.repository.getProposals(accountId, accessToken, page, size);
  }
}

export default GetAccountProposalsUseCase;
