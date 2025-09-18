import React from 'react';
import {Image, ImageProps} from 'react-native';
import tw from 'styles';

interface ProposalCardImageProps extends ImageProps {
  imageSrc: string;
}

const ProposalCardImage: React.FC<ProposalCardImageProps> = ({
  imageSrc,
  ...props
}) => {
  return (
    <Image
      source={{
        uri: imageSrc,
      }}
      style={tw`flex-1`}
      {...props}
    />
  );
};

export default ProposalCardImage;
