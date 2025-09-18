import React from 'react';
import {View, ScrollView} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';

import AppBar from '@app/common/components/AppBar';
import {
  AssetType,
  DigitalAssetSectionType,
} from '@app/features/digitalAssets/domain/entities';
import SummarySection from '../components/SummarySection';
import SummaryShortSection from '../components/SummaryShortSection';
import DataListSection from '../components/DataListSection';
import ActionsSection from '../components/ActionsSection/ActionsSection';
import {useDigitalAsset} from '../hooks/useDigitalAsset';

type DigitalAssetDetailScreenProps = {
  route: {
    params: {
      assetType: AssetType;
    };
  };
};

export default function DigitalAssetDetailScreen({
  route,
}: DigitalAssetDetailScreenProps) {
  const {top} = useSafeAreaInsets();
  const {t} = useTranslation();

  const {assetType} = route.params;

  const {data: digitalAssetDetail} = useDigitalAsset({
    assetType,
    socialMediaAccount: 'instagram',
  });

  const assetData = digitalAssetDetail?.data;

  if (!assetData) {
    return null;
  }

  return (
    <View style={tw`flex-1 px-0 pt-[${top}px]`}>
      <AppBar
        title={t(`digitalAssets.detail.${assetType}.title`)}
        showOrbidiIsotype={false}
        titleWeight="geistSemiBold"
        showGoBack
        backgroundColor="background"
      />
      <ScrollView
        style={tw`flex-1 bg-background px-4 gap-4`}
        contentContainerStyle={tw`pb-28`}
        showsVerticalScrollIndicator={false}>
        <View style={tw`flex-1 gap-4 pb-4`}>
          {assetData.sections.map(section => {
            switch (section.section_type) {
              case DigitalAssetSectionType.SUMMARY:
                return section.preview ? (
                  <SummarySection
                    key={section.section_type}
                    section={section}
                    status={assetData.state}
                  />
                ) : (
                  <SummaryShortSection
                    key={section.section_type}
                    section={{
                      ...section,
                      section_type: DigitalAssetSectionType.SUMMARY_SHORT,
                    }}
                    status={assetData.state}
                    assetType={assetType}
                  />
                );

              case DigitalAssetSectionType.SUMMARY_SHORT:
                return (
                  <SummaryShortSection
                    key={section.section_type}
                    section={section}
                    status={assetData.state}
                    assetType={assetType}
                  />
                );
              case DigitalAssetSectionType.DATA_LIST:
                return (
                  <DataListSection
                    key={section.section_type}
                    section={section}
                    status={assetData.state}
                  />
                );
              case DigitalAssetSectionType.ACTIONS:
                return (
                  <ActionsSection
                    key={section.section_type}
                    section={section}
                  />
                );
              default:
                return null;
            }
          })}
        </View>
      </ScrollView>
    </View>
  );
}
