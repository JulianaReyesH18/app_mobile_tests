import {useQuery} from '@tanstack/react-query';
import {endOfMonth, startOfMonth} from 'date-fns';
import {container, TYPES} from '@app/common/inversify.config';
import {
  AssetType,
  DigitalAssetDetailEntity,
  SocialMediaAccount,
} from '@app/features/digitalAssets/domain/entities';
import GetWebDigitalAssetUseCase, {
  GetWebDigitalAssetUseCaseParams,
} from '@app/features/digitalAssets/domain/use_cases/getWebDigitalAssetUseCase';
import GetSocialMediaDigitalAssetUseCase, {
  GetSocialMediaDigitalAssetUseCaseParams,
} from '@app/features/digitalAssets/domain/use_cases/getSocialMediaDigitalAssetUseCase';
import GetSeoDigitalAssetUseCase, {
  GetSeoDigitalAssetUseCaseParams,
} from '@app/features/digitalAssets/domain/use_cases/getSeoDigitalAssetUseCase';
import GetGmbDigitalAssetUseCase, {
  GetGmbDigitalAssetUseCaseParams,
} from '@app/features/digitalAssets/domain/use_cases/getGmbDigitalAssetUseCase';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {UseCase} from '@app/common/use_cases/use_case';
import {DataState} from '@app/common/resources/DataState';

interface UseDigitalAssetParams {
  assetType: AssetType;
  socialMediaAccount?: SocialMediaAccount;
}

const useCases: Record<
  AssetType,
  UseCase<
    DataState<DigitalAssetDetailEntity>,
    | GetWebDigitalAssetUseCaseParams
    | GetSocialMediaDigitalAssetUseCaseParams
    | GetSeoDigitalAssetUseCaseParams
    | GetGmbDigitalAssetUseCaseParams
  >
> = {
  [AssetType.WEB]: container.get<GetWebDigitalAssetUseCase>(
    TYPES.GetWebDigitalAssetUseCase,
  ),
  [AssetType.SOCIAL_MEDIA]: container.get<GetSocialMediaDigitalAssetUseCase>(
    TYPES.GetSocialMediaDigitalAssetUseCase,
  ),
  [AssetType.SEO]: container.get<GetSeoDigitalAssetUseCase>(
    TYPES.GetSeoDigitalAssetUseCase,
  ),
  [AssetType.GOOGLE_MY_BUSINESS]: container.get<GetGmbDigitalAssetUseCase>(
    TYPES.GetGmbDigitalAssetUseCase,
  ),
};

export function useDigitalAsset({
  assetType,
  socialMediaAccount,
}: UseDigitalAssetParams) {
  const {selectedAccount} = useSelectedAccount();

  if (!selectedAccount) {
    throw new Error('No account selected');
  }

  const queryKey = [
    'digitalAsset',
    selectedAccount.uuid,
    assetType,
    socialMediaAccount,
  ];

  return useQuery({
    queryKey,
    queryFn: async () => {
      const useCase = useCases[assetType];

      if (!useCase) {
        throw new Error(`Unsupported asset type: ${assetType}`);
      }

      if (assetType === AssetType.SOCIAL_MEDIA && !socialMediaAccount) {
        throw new Error(
          'Social media account is required for social media assets',
        );
      }

      return useCase.execute({
        accountUuid: selectedAccount.uuid,
        assetType,
        socialMediaAccount: socialMediaAccount!,
        from_date: startOfMonth(new Date()),
        to_date: endOfMonth(new Date()),
      });
    },
    enabled: !!selectedAccount,
  });
}
