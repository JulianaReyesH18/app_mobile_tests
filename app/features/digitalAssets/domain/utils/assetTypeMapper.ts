import {AssetType, SocialMediaAccount} from '../entities';

export class AssetTypeMapper {
  static toApiPath(
    assetType: AssetType,
    socialMediaAccount?: SocialMediaAccount,
  ): string {
    switch (assetType) {
      case AssetType.WEB:
        return 'web-analytics';
      case AssetType.SOCIAL_MEDIA:
        if (!socialMediaAccount) {
          throw new Error(
            'Social media account is required for social media assets',
          );
        }

        return `${socialMediaAccount}-analytics`;
      case AssetType.SEO:
        return 'seo-analytics';
      case AssetType.GOOGLE_MY_BUSINESS:
        return 'gmb-analytics';
      default:
        throw new Error(`Unsupported asset type: ${assetType}`);
    }
  }
}
