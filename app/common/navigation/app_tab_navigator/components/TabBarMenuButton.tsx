import OrbidiText from '@app/common/components/OrbidiText';
import {TextStyle, View, ViewStyle, TouchableOpacity} from 'react-native';
import {ActivityIndicator} from 'react-native-paper';
import tw from 'styles';

interface TabBarMenuButtonProps {
  onPress: () => void;
  label: string;
  icon: JSX.Element;
  isSelected?: boolean;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  loading?: boolean;
  disabled?: boolean;
}

export default function TabBarMenuButton({
  onPress,
  icon,
  label,
  isSelected,
  loading,
  textStyle,
  disabled,
}: TabBarMenuButtonProps) {
  return (
    <TouchableOpacity
      onPress={() => !disabled && onPress()}
      style={{
        ...tw`w-22 rounded-lg px-2 py-2 items-center`,
      }}>
      <View style={tw`${isSelected ? 'rounded-lg p-0.2' : ''}`}>
        <View style={[tw`rounded-7px justify-center px-12 pt-3 pb-1  `]}>
          {loading ? (
            <ActivityIndicator size={24} color="darkBackground" />
          ) : (
            icon
          )}
        </View>
      </View>
      <OrbidiText
        text={label}
        style={{
          ...tw`text-xs leading-4 mx-auto ${
            isSelected ? 'mt-0.6' : 'mt-0'
          } text-center text-textSub`,
          ...textStyle,
        }}
        numberOfLines={1}
      />
    </TouchableOpacity>
  );
}
