import React from 'react';
import {FlatList, Image, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import tw from 'styles';
import AssetCard from '@app/features/digitalAssets/presentation/components/AssetCard/AssetCard';
import {AssetType} from '@app/features/digitalAssets/domain/entities';
import OrbidiText from '@app/common/components/OrbidiText';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import DigitalAssetsScreenRouteConstants, {
  DigitalAssetsStackNavigation,
} from '@app/common/navigation/digital_assets_stack_navigator/types';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {ASSSETS_MOCK} from '../../../digitalAssets/presentation/mocks/digital_assets_mocks';

interface DigitalAssetsHomeSectionProps {
  title: string;
  onMorePress?: () => void;
}

export default function DigitalAssetsHomeSection({
  title,
  onMorePress,
}: DigitalAssetsHomeSectionProps) {
  const {enableDigitalAssets} = useEnableFeatures();

  const navigation = useNavigation<
    StackNavigation & DigitalAssetsStackNavigation
  >();

  if (!enableDigitalAssets) return null;

  const handleNavigateToDigitalAssetDetail = (assetType: AssetType) => {
    navigation.navigate(ScreenRouteConstants.DigitalAssetsScreen, {
      screen: DigitalAssetsScreenRouteConstants.DigitalAssetDetailScreen,
      params: {
        assetType,
      },
    });
  };

  return (
    <View style={tw`my-4`}>
      <View style={tw`flex-row items-center mb-1`}>
        <OrbidiText text={title} style={tw`font-geistSemiBold text-5`} />
        <TouchableOpacity
          style={tw`ml-auto items-center`}
          onPress={onMorePress}>
          <Image
            style={tw`w-7 h-7`}
            source={require('assets/icons/new-page-icon.png')}
          />
        </TouchableOpacity>
      </View>
      <FlatList
        data={ASSSETS_MOCK}
        renderItem={({item}) => (
          <AssetCard
            iconPath={item.iconPath}
            title={item.title}
            status={item.status}
            onPress={() => {
              handleNavigateToDigitalAssetDetail(item.assetType);
            }}
          />
        )}
        keyExtractor={item => item.title}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={tw`flex-row gap-3 py-2 pl-1 pr-2`}
      />
    </View>
  );
}
