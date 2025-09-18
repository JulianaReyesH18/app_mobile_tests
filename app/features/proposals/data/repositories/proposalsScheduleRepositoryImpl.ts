import {TYPES, container} from '@app/common/inversify.config';
import {DataState} from '@app/common/resources/DataState';

import {injectable} from 'inversify';
import {
  ProposalsScheduleDataSource,
  ProposalsScheduleRequestParams,
} from '@app/features/proposals/domain/data_sources/proposalsScheduleDataSource';
import {ProposalScheduleRepository} from '@app/features/proposals/domain/repositories/proposalsScheduleRepository';
import {ProposalSchedule} from '@app/features/proposals/domain/entities/ProposalSchedule';

@injectable()
class ProposalScheduleRepositoryImpl implements ProposalScheduleRepository {
  private proposalScheduleDataSource: ProposalsScheduleDataSource;

  constructor() {
    this.proposalScheduleDataSource =
      container.get<ProposalsScheduleDataSource>(
        TYPES.ProposalScheduleDataSource,
      );
  }

  getSchedule(
    params: ProposalsScheduleRequestParams,
  ): Promise<DataState<ProposalSchedule[]>> {
    return this.proposalScheduleDataSource.getSchedule(params);
  }
}

export {ProposalScheduleRepositoryImpl};
