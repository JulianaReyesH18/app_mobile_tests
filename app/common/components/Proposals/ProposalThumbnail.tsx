import React from 'react';
import {
  Attachment,
  ProductCategory,
  ProductPlatform,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal';
import GoogleMyBusinessIcon from '../icons/GoogleMyBussinesIcon';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import SeoIcon from '../icons/SeoIcon';
import tw from 'styles';
import {Image, View} from 'react-native';
import FacebookIcon from '@app/common/components/icons/FacebookIcon';

interface ProposalThumbnailProps {
  type: ProposalType;
  platform: ProductPlatform;
  attachments: Attachment[];
  product_category: ProductCategory;
  containerStyle?: any;
}

const ProposalThumbnail = ({
  type,
  platform,
  attachments,
  product_category,
  containerStyle,
}: ProposalThumbnailProps) => {
  const getPlatformIcon = () => {
    switch (platform) {
      case ProductPlatform.INSTAGRAM:
        return require('@assets/icons/instagram.png');

      case ProductPlatform.GMAIL:
        return <GoogleMyBusinessIcon />;

      case ProductPlatform.WEBSITE:
        if (product_category === ProductCategory.SEO) {
          return <SeoIcon />;
        } else {
          return require('@assets/icons/web.png');
        }

      case ProductPlatform.FACEBOOK:
        return <FacebookIcon />;

      default:
        if (type === ProposalType.INFO) {
          const attachment = ProposalUtils.getUrlAttachment(attachments);

          if (attachment && attachment.type === 'pdf') {
            return require('@assets/icons/pdf.png');
          }
        }
    }

    return require('@assets/icons/instagram.png');
  };
  const icon = getPlatformIcon();

  if (typeof icon === 'object') {
    return (
      <View
        style={[
          tw`bg-white rounded-full border border-tagNeutralBorder z-1 justify-center items-center h-8 w-8`,
          containerStyle,
        ]}>
        {icon}
      </View>
    );
  }
  return (
    <View style={[tw`p-1 rounded-md`, containerStyle]}>
      <Image source={icon} style={tw`aspect-square flex-1`} />
    </View>
  );
};

export default ProposalThumbnail;
