import {Pressable, TextStyle, View} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';

interface TagOptionProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  startIcon?: React.ReactNode;
  textStyle?: TextStyle;
}

export default function TagOption({
  label,
  isSelected,
  onPress,
  startIcon,
  textStyle,
}: TagOptionProps) {
  const selectedStyle = `bg-translucentWhite border border-primaryBase`;
  const unselectedStyle = `bg-white border border-graySecondary`;
  const tagChipStyle = isSelected ? selectedStyle : unselectedStyle;

  return (
    <Pressable
      style={tw`px-3 py-2 items-center justify-center rounded-15 flex-row ${tagChipStyle}`}
      onPress={onPress}>
      {startIcon && <View style={tw`mr-1`}>{startIcon}</View>}
      <OrbidiText
        text={label}
        style={{...tw`text-black text-3.5 h-5 leading-5`, ...textStyle}}
      />
    </Pressable>
  );
}
