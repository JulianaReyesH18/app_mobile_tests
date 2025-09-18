import {injectable} from 'inversify';
import {USER_SERVICE_URL} from '@app/common/constants/apiConstants';
import {DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {
  ApiCheckClientFeedbackResponse,
  ApiSubmitClientFeedbackRequest,
  ApiSubmitClientFeedbackResponse,
} from '../models/apiClientFeedback';
import {ClientFeedbackDataSource} from '../../domain/data_sources/clientFeedbackDataSource';
import {
  CheckClientFeedbackRequestParams,
  CheckClientFeedbackResponse,
  SubmitClientFeedbackRequestParams,
} from '../../domain/entities/clientFeedback';

const clientFeedbackHttpHandler = new HttpRequestHandler(USER_SERVICE_URL);

@injectable()
class ApiClientFeedbackDataSourceImpl implements ClientFeedbackDataSource {
  async submitFeedback(
    params: SubmitClientFeedbackRequestParams,
  ): Promise<DataState<ApiSubmitClientFeedbackResponse>> {
    const requestBody: ApiSubmitClientFeedbackRequest = {
      rating: params.rating,
      feedback: params.feedback,
    };

    return await clientFeedbackHttpHandler.post<ApiSubmitClientFeedbackResponse>(
      requestBody,
      `/users/feedback`,
      params.accessToken,
    );
  }

  async checkFeedbackForm(
    params: CheckClientFeedbackRequestParams,
  ): Promise<DataState<CheckClientFeedbackResponse>> {
    return await clientFeedbackHttpHandler.get<ApiCheckClientFeedbackResponse>(
      `/users/feedback/check`,
      params.accessToken,
    );
  }
}

export default ApiClientFeedbackDataSourceImpl;
