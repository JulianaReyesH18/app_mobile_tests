import {View} from 'react-native';
import {Direction} from 'react-native-calendars/src/types';
import {Icon} from 'react-native-paper';
import tw from 'styles';

interface SelectMonthArrowProps {
  direction: Direction;
}

export default function SelectMonthArrow({
  direction,
}: Readonly<SelectMonthArrowProps>) {
  return (
    <View
      style={tw`bg-white rounded-full w-10 h-10 border border-unselectedDot items-center justify-center`}>
      <Icon
        source={direction === 'left' ? 'chevron-left' : 'chevron-right'}
        size={22}
      />
    </View>
  );
}
