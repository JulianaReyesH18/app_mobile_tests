import {DataState} from '@app/common/resources/DataState';
import {
  SubmitClientFeedbackRequestParams,
  SubmitClientFeedbackResponse,
  CheckClientFeedbackRequestParams,
  CheckClientFeedbackResponse,
} from '../entities/clientFeedback';

export interface ClientFeedbackDataSource {
  submitFeedback(
    params: SubmitClientFeedbackRequestParams,
  ): Promise<DataState<SubmitClientFeedbackResponse>>;

  checkFeedbackForm(
    params: CheckClientFeedbackRequestParams,
  ): Promise<DataState<CheckClientFeedbackResponse>>;
}
