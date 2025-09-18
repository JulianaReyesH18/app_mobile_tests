import {WelcomeSlide} from '@app/features/welcome/domain/entities/WelcomeSlide';
import CarouselImage from '@app/features/welcome/presentation/components/CarouselImage';
import {View} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {screenWidth} from '@app/common/constants/deviceConstants.ts';

const CarouselItem = ({image, title, description}: WelcomeSlide) => {
  return (
    <View style={tw`flex items-center justify-center w-${screenWidth}px`}>
      <CarouselImage source={image} />
      <View style={tw`my-10 max-w-[60%] flex-initial`}>
        <OrbidiText
          text={title}
          style={tw`text-32px leading-10 text-center mb-2`}
        />
        <OrbidiText
          text={description}
          style={tw`text-14px leading-5 text-center tracking-wide text-tagNeutralText`}
        />
      </View>
    </View>
  );
};

export default CarouselItem;
