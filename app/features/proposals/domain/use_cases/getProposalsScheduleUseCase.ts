import {container, TYPES} from '@app/common/inversify.config';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {ProposalSchedule} from '../entities/ProposalSchedule';
import {ProposalScheduleRepository} from '../repositories/proposalsScheduleRepository';

interface GetProposalScheduleUseCaseParams {
  accountUuid: string;
  startDate: Date;
  endDate: Date;
}

@injectable()
class GetProposalScheduleUseCase
  implements
    UseCase<DataState<ProposalSchedule[]>, GetProposalScheduleUseCaseParams>
{
  private repository: ProposalScheduleRepository;
  private authTokenManagementService: AuthTokenManagementService;

  constructor() {
    this.repository = container.get<ProposalScheduleRepository>(
      TYPES.ProposalScheduleRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute({
    accountUuid,
    endDate,
    startDate,
  }: GetProposalScheduleUseCaseParams): Promise<DataState<ProposalSchedule[]>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.repository.getSchedule({
      accessToken,
      startDate,
      endDate,
      accountUuid,
    });
  }
}

export default GetProposalScheduleUseCase;
