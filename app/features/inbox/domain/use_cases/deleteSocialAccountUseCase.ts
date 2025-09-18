import {TYPES, container} from '@app/common/inversify.config';
import {DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {DeleteAccountPlatformUseCaseParams} from '@app/features/inbox/domain/data_sources/inboxDataSource';
import {DeleteAccountPlatformEntityResponse} from '@app/features/inbox/domain/entities/LoginPlatform';
import {injectable} from 'inversify';
import {PlatformNamesEnum} from '../entities/SummaryPlatform';

type DeleteAccountPlatformUseCase = UseCase<
  DataState<DeleteAccountPlatformEntityResponse>,
  DeleteAccountPlatformUseCaseParams
>;

@injectable()
class DeleteSocialAccountUseCase {
  private strategy: DeleteAccountPlatformUseCase | null;
  private deleteGoogleAccountStrategy: DeleteAccountPlatformUseCase;
  private deleteInstagramAccountStrategy: DeleteAccountPlatformUseCase;

  constructor() {
    this.strategy = null;
    this.deleteGoogleAccountStrategy =
      container.get<DeleteAccountPlatformUseCase>(
        TYPES.DeleteGoogleAccountPlatformUseCase,
      );
    this.deleteInstagramAccountStrategy =
      container.get<DeleteAccountPlatformUseCase>(
        TYPES.DeleteInstagramAccountPlatformUseCase,
      );
  }

  defineStrategy(platform: PlatformNamesEnum) {
    switch (platform) {
      case PlatformNamesEnum.GOOGLE_MY_BUSINESS:
        this.strategy = this.deleteGoogleAccountStrategy;
        break;
      case PlatformNamesEnum.INSTAGRAM:
        this.strategy = this.deleteInstagramAccountStrategy;
        break;
      default:
        return;
    }
  }

  async execute({
    accountId,
  }: DeleteAccountPlatformUseCaseParams): Promise<
    DataState<DeleteAccountPlatformEntityResponse>
  > {
    if (!this.strategy) {
      throw new Error('Strategy not defined');
    }

    return this.strategy.execute({accountId});
  }
}

export default DeleteSocialAccountUseCase;
