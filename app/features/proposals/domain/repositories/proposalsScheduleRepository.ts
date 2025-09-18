import {DataState} from '@app/common/resources/DataState';
import {ProposalsScheduleRequestParams} from '@app/features/proposals/domain/data_sources/proposalsScheduleDataSource';
import {ProposalSchedule} from '@app/features/proposals/domain/entities/ProposalSchedule';

interface ProposalScheduleRepository {
  getSchedule(
    params: ProposalsScheduleRequestParams,
  ): Promise<DataState<ProposalSchedule[]>>;
}

export type {ProposalScheduleRepository};
