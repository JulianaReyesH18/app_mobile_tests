import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {TextStyle, View, ViewStyle} from 'react-native';
import tw from 'styles';

interface MenuButtonProps {
  onPress: () => void;
  label: string;
  icon: JSX.Element;
  isSelected?: boolean;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
}

export default function MenuButton({
  onPress,
  icon,
  label,
  isSelected,
  containerStyle,
  textStyle,
}: MenuButtonProps) {
  return (
    <View
      // eslint-disable-next-line react-native/no-inline-styles
      style={{
        ...tw`w-20 rounded-lg px-2 pt-2 pb-2 items-center flex-col`,
        flexBasis: '30%',
        ...containerStyle,
      }}>
      <View
        style={tw`${
          isSelected
            ? 'rounded-7px border-2 border-filterFilterSelected p-0.2'
            : ''
        }`}>
        <PrimaryButton
          onPress={onPress}
          isSecondary={true}
          buttonStyle={tw`flex flex-1 items-center justify-center p-0 font-geistMedium`}
          containerStyle={tw`aspect-square w-12 h-12 mx-auto`}
          child={icon}
        />
      </View>
      <OrbidiText
        text={label}
        style={{
          ...tw`text-3 leading-4 mx-auto ${
            isSelected ? 'mt-0.6' : 'mt-2'
          } text-center text-textSub`,
          ...textStyle,
        }}
        numberOfLines={2}
      />
    </View>
  );
}
