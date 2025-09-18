import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import type {ClientFeedbackRepository} from '../repositories/clientFeedbackRepository';
import {container, TYPES} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {
  SubmitClientFeedbackRequestParams,
  SubmitClientFeedbackResponse,
} from '../../domain/entities/clientFeedback';

export interface SubmitClientFeedbackUseCaseParams {
  rating: string;
  feedback?: string;
}

@injectable()
class SubmitClientFeedbackUseCase {
  private readonly repository: ClientFeedbackRepository;
  private readonly authTokenManagementService: AuthTokenManagementService;
  constructor() {
    this.repository = container.get<ClientFeedbackRepository>(
      TYPES.ClientFeedbackRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(
    params: SubmitClientFeedbackUseCaseParams,
  ): Promise<DataState<SubmitClientFeedbackResponse>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    const requestParams: SubmitClientFeedbackRequestParams = {
      rating: params.rating,
      feedback: params.feedback,
      accessToken,
    };

    return await this.repository.submitFeedback(requestParams);
  }
}

export default SubmitClientFeedbackUseCase;
