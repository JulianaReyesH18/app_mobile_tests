import {DataFailed, DataState} from '@app/common/resources/DataState';
import {UseCase} from '@app/common/use_cases/use_case';
import {injectable} from 'inversify';
import {
  UpdateAccountLogoRequestParams,
  UpdateAccountLogoResponse,
} from '../data_sources/RemoteAccountDataSource';
import {AuthTokenManagementService} from '@app/common/services/AuthTokenManagementService';
import {TYPES, container} from '@app/common/inversify.config';
import AccountRepository from '../repositories/AccountRepository';

interface UpdateAccountLogoUseCaseParams {
  image: string;
  accountId: string;
  fileExtension: string;
}

@injectable()
class UpdateAccountLogoUseCase
  implements
    UseCase<
      DataState<UpdateAccountLogoResponse>,
      UpdateAccountLogoRequestParams
    >
{
  private accountRepository: AccountRepository;
  private authTokenManagementService: AuthTokenManagementService;
  constructor() {
    this.accountRepository = container.get<AccountRepository>(
      TYPES.AccountRepository,
    );
    this.authTokenManagementService = container.get<AuthTokenManagementService>(
      TYPES.AuthTokenManagementService,
    );
  }

  async execute(
    params: UpdateAccountLogoUseCaseParams,
  ): Promise<DataState<UpdateAccountLogoResponse>> {
    const accessToken =
      await this.authTokenManagementService.validateAndRefreshToken();

    if (accessToken === null) {
      return new DataFailed('Token is not valid');
    }

    return this.accountRepository.updateAccountLogo({
      token: accessToken,
      image: params.image,
      accountId: params.accountId,
      fileExtension: params.fileExtension,
    });
  }
}

export default UpdateAccountLogoUseCase;
