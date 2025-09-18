import {
  ApiResponseErrors,
  PRODLINE_SERVICE_URL,
} from '@app/common/constants/apiConstants';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';

import {injectable} from 'inversify';
import {
  ProposalsScheduleDataSource,
  ProposalsScheduleRequestParams,
} from '@app/features/proposals/domain/data_sources/proposalsScheduleDataSource';
import {ProposalSchedule} from '@app/features/proposals/domain/entities/ProposalSchedule';

const proposalHttpHandler = new HttpRequestHandler(PRODLINE_SERVICE_URL);

@injectable()
class ApiProposalsScheduleDataSourceImpl
  implements ProposalsScheduleDataSource
{
  async getSchedule({
    accessToken,
    accountUuid,
    startDate,
    endDate,
  }: ProposalsScheduleRequestParams): Promise<DataState<ProposalSchedule[]>> {
    try {
      const startDateString = startDate.toISOString();
      const endDateString = endDate.toISOString();

      return await proposalHttpHandler.get<ProposalSchedule[]>(
        `/task-management/accounts/${accountUuid}/schedule?start_date=${startDateString}&end_date=${endDateString}`,
        accessToken,
      );
    } catch (error) {
      return new DataFailed(ApiResponseErrors.Unknown);
    }
  }
}

export {ApiProposalsScheduleDataSourceImpl};
