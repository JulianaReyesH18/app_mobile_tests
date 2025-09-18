import {NavigationProp} from '@react-navigation/native';
import {AssetType} from '@app/features/digitalAssets/domain/entities';

enum DigitalAssetsScreenRouteConstants {
  DigitalAssetsScreen = 'DigitalAssetsScreen',
  DigitalAssetDetailScreen = 'DigitalAssetDetailScreen',
}

export type DigitalAssetsStackParamList = {
  readonly DigitalAssetsScreen: {
    screen?: DigitalAssetsScreenRouteConstants;
    params?: {
      assetType: AssetType;
    };
  };
  readonly DigitalAssetDetailScreen: {
    assetType: AssetType;
  };
};

export type DigitalAssetsStackNavigation =
  NavigationProp<DigitalAssetsStackParamList>;

export default DigitalAssetsScreenRouteConstants;
