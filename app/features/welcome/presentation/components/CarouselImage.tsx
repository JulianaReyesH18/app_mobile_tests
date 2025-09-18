import {Image, ImageSourcePropType} from 'react-native';
import tw from 'styles';
import {screenWidth} from '@app/common/constants/deviceConstants.ts';

interface ImageProps {
  source: ImageSourcePropType;
}
const CarouselImage: React.FC<ImageProps> = ({source}) => {
  return (
    <Image
      source={source}
      style={tw.style(`w-${screenWidth}px flex-1`, {
        resizeMode: 'contain',
      })}
    />
  );
};

export default CarouselImage;
