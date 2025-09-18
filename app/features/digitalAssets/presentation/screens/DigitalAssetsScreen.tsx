import React from 'react';
import {View, ScrollView, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';

import AppBar from '@app/common/components/AppBar';
import AssetCard from '../components/AssetCard/AssetCard';
import {AssetType} from '@app/features/digitalAssets/domain/entities';
import DigitalIdentityCard from '../components/DigitalIdentityCard';
import GalleryCard from '../components/GalleryCard';
import {useNavigation} from '@react-navigation/native';
import DigitalAssetsScreenRouteConstants, {
  DigitalAssetsStackNavigation,
} from '@app/common/navigation/digital_assets_stack_navigator/types';
import {ASSSETS_MOCK} from '../mocks/digital_assets_mocks';
import {widthWithPadding} from '@app/common/constants/deviceConstants';

const GRID_COLUMNS = 2;
const ASSETS_GAP_COMPENSATION = 16;
export default function DigitalAssetsScreen() {
  const {top} = useSafeAreaInsets();
  const {t} = useTranslation();

  const navigation = useNavigation<DigitalAssetsStackNavigation>();

  const handleNavigateToDigitalAssetDetail = (assetType: AssetType) => {
    navigation.navigate(
      DigitalAssetsScreenRouteConstants.DigitalAssetDetailScreen,
      {
        assetType,
      },
    );
  };

  const singleAssetWidth =
    (widthWithPadding - ASSETS_GAP_COMPENSATION) / GRID_COLUMNS;

  return (
    <View style={tw`flex-1 px-0 pt-[${top}px]`}>
      <AppBar
        title={t('digitalAssets.title')}
        showOrbidiIsotype={false}
        titleWeight="geistSemiBold"
        showGoBack
        backgroundColor="background"
      />
      <ScrollView
        style={tw`flex-1 bg-background px-4`}
        showsVerticalScrollIndicator={false}>
        <View
          style={tw`flex-row w-full items-center justify-center gap-3 mb-2`}>
          <DigitalIdentityCard />
          <GalleryCard />
        </View>

        <FlatList
          style={tw`w-full flex-1`}
          data={ASSSETS_MOCK}
          renderItem={({item}) => (
            <View style={tw`m-1`}>
              <AssetCard
                iconPath={item.iconPath}
                title={item.title}
                status={item.status}
                onPress={() => {
                  handleNavigateToDigitalAssetDetail(item.assetType);
                }}
                width={singleAssetWidth}
              />
            </View>
          )}
          keyExtractor={(item, index) => `${item.title}-${index}`}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={tw`py-2 mx-auto w-full`}
          numColumns={GRID_COLUMNS}
          horizontal={false}
        />
      </ScrollView>
    </View>
  );
}
