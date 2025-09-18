import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import type {ClientFeedbackRepository} from '../../domain/repositories/clientFeedbackRepository';
import type {ClientFeedbackDataSource} from '../../domain/data_sources/clientFeedbackDataSource';

import {container, TYPES} from '@app/common/inversify.config';
import {
  CheckClientFeedbackRequestParams,
  CheckClientFeedbackResponse,
  SubmitClientFeedbackRequestParams,
  SubmitClientFeedbackResponse,
} from '../../domain/entities/clientFeedback';

@injectable()
class ClientFeedbackRepositoryImpl implements ClientFeedbackRepository {
  private readonly dataSource: ClientFeedbackDataSource;
  constructor() {
    this.dataSource = container.get<ClientFeedbackDataSource>(
      TYPES.ClientFeedbackDataSource,
    );
  }

  async submitFeedback(
    params: SubmitClientFeedbackRequestParams,
  ): Promise<DataState<SubmitClientFeedbackResponse>> {
    try {
      return await this.dataSource.submitFeedback(params);
    } catch (error) {
      return new DataFailed(`Failed to submit client feedback: ${error}`);
    }
  }

  async checkFeedbackForm(
    params: CheckClientFeedbackRequestParams,
  ): Promise<DataState<CheckClientFeedbackResponse>> {
    try {
      return await this.dataSource.checkFeedbackForm(params);
    } catch (error) {
      return new DataFailed(`Failed to check client feedback form: ${error}`);
    }
  }
}

export default ClientFeedbackRepositoryImpl;
