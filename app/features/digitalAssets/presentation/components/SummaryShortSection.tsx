import {View, Image, ImageSourcePropType} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {
  AssetStatus,
  AssetType,
  SummaryShortSectionType,
} from '../../domain/entities';
import DataListSection from './DataListSection';

interface SummaryShortSectionProps {
  section: SummaryShortSectionType;
  status: AssetStatus;
  assetType: AssetType;
}

const ICON_PATHS: Partial<Record<AssetType, ImageSourcePropType>> = {
  [AssetType.GOOGLE_MY_BUSINESS]: require('assets/icons/google-logo-color.png'),
  [AssetType.SOCIAL_MEDIA]: require('assets/icons/instagram.png'),
};

export default function SummaryShortSection({
  section,
  status,
  assetType,
}: SummaryShortSectionProps) {
  const iconPath =
    ICON_PATHS[assetType] || require('assets/icons/instagram.png');

  return (
    <View style={tw`bg-white rounded-3 p-4`}>
      <View style={tw`flex-row justify-between items-center mb-4`}>
        <View
          style={tw`flex-row items-center py-4 px-3 gap-2 bg-digitalAssets-summaryShort-background rounded-3 flex-1`}>
          <View
            style={tw`flex-row items-center gap-2 bg-white w-10 h-10 rounded-2.5 justify-center`}>
            <Image source={iconPath} style={tw`w-7 h-7`} />
          </View>
          <View style={tw`flex-1 justify-center gap-0.5`}>
            <OrbidiText
              text={section.title.sub}
              style={tw`text-2.75 h-3 leading-3 font-geistMedium text-textPrimary`}
            />
            <OrbidiText
              text={section.title.main}
              style={tw`text-3.5 h-4 leading-4 font-geistSemiBold text-textPrimary`}
            />
          </View>
        </View>
      </View>
      <DataListSection
        section={section}
        status={status}
        disableBackground={true}
      />
    </View>
  );
}
