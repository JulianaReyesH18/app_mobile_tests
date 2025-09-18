import {injectable} from 'inversify';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import type {ClientFeedbackRepository} from '../repositories/clientFeedbackRepository';
import {container, TYPES} from '@app/common/inversify.config';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {CheckClientFeedbackResponse} from '../../domain/entities/clientFeedback';

@injectable()
class CheckClientFeedbackUseCase {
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

  async execute(): Promise<DataState<CheckClientFeedbackResponse>> {
    try {
      const accessToken =
        await this.authTokenManagementService.validateAndRefreshToken();

      if (accessToken === null) {
        return new DataFailed('Token is not valid');
      }

      return await this.repository.checkFeedbackForm({
        accessToken,
      });
    } catch (error) {
      return new DataFailed(`Failed to get brief: ${error}`);
    }
  }
}

export default CheckClientFeedbackUseCase;
