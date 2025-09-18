import React, {ReactNode} from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native';
import tw from 'styles';
import useEnableFeatures from '@app/common/hooks/useEnableFeatures';
import {
  ProductCategory,
  ProductPlatform,
} from '@app/features/proposals/domain/entities/Proposal';
import BoosterChip from '@app/common/components/BoosterChip';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import ExpirationTag from '../ProposalFooter/Expiration/ExpirationTag';
import ProposalModeTagLabel from './ProposalModeTag/ProposalModeTagLabel';

interface ProposalCardOverlayHeaderProps {
  iconSrc?: ImageSourcePropType | React.ReactNode;
  productMode?: string;
  productModeIcon?: ReactNode;
  productCategory?: ProductCategory;
  platform?: ProductPlatform;
  isPremium?: boolean;
  proposalExpirationDate: Date;
  containerStyle?: StyleProp<ViewStyle>;
  compact?: boolean;
}

const IconSizes = {
  seoWeb: 30,
  default: 13,
  defaultCompact: 13,
  defaultRegular: 21,
};

export default function ProposalCardOverlayHeader({
  iconSrc,
  productMode,
  productModeIcon,
  productCategory,
  platform,
  isPremium,
  proposalExpirationDate,
  containerStyle,
  compact,
}: Readonly<ProposalCardOverlayHeaderProps>) {
  const {enablePremiumProposals} = useEnableFeatures();
  const showPremiumTag = Boolean(enablePremiumProposals && isPremium);
  const {isNextToExpire} = ProposalUtils.getProposalRemainingTime(
    proposalExpirationDate,
  );

  const getProposalThumbnail = () => {
    const containerSize = compact ? 'h-5 w-5' : 'h-8 w-8';

    if (React.isValidElement(iconSrc)) {
      return (
        <View
          style={tw`flex justify-center items-center rounded-full bg-white border border-tagNeutralBorder ${containerSize}`}>
          {iconSrc}
        </View>
      );
    }
    const isSeoWeb =
      productCategory === ProductCategory.SEO &&
      platform === ProductPlatform.WEBSITE;
    const imageSize = isSeoWeb
      ? IconSizes.seoWeb
      : compact
      ? IconSizes.defaultCompact
      : IconSizes.defaultRegular;
    return (
      <Pressable
        style={tw`flex justify-center items-center rounded-full bg-white border border-tagNeutralBorder ${containerSize}`}
        onPress={() => console.log('Pressed')}>
        <Image
          source={iconSrc as ImageSourcePropType}
          style={[
            {
              width: imageSize,
              height: imageSize,
            },
          ]}
          resizeMode="contain"
        />
      </Pressable>
    );
  };

  return (
    <View
      style={[
        tw`absolute flex-row items-center w-full px-5 mt-5 gap-1 z-2`,
        containerStyle,
      ]}>
      {getProposalThumbnail()}
      {!!productMode && (
        <ProposalModeTagLabel
          productMode={productMode}
          icon={productModeIcon}
          compact={compact}
        />
      )}
      <BoosterChip
        isActive={showPremiumTag}
        boosterType="premium"
        color="dark"
        containerStyle="h-full max-h-8 rounded-3"
        iconSize={compact ? 12 : 14}
        labelStyle={compact ? 'text-xs' : 'text-sm'}
      />
      {isNextToExpire && (
        <ExpirationTag
          variant="default"
          expirationDate={proposalExpirationDate}
          containerStyle="h-full max-h-8 px-2.5 py-1.25"
        />
      )}
    </View>
  );
}
