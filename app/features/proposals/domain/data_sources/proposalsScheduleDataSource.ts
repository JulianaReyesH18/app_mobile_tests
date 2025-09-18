import {DataState} from '@app/common/resources/DataState';
import {ProposalSchedule} from '../entities/ProposalSchedule';

interface ProposalsScheduleDataSource {
  getSchedule(
    params: ProposalsScheduleRequestParams,
  ): Promise<DataState<ProposalSchedule[]>>;
}

export interface ProposalsScheduleRequestParams {
  accessToken: string;
  accountUuid: string;
  startDate: Date;
  endDate: Date;
}

export type {ProposalsScheduleDataSource};
