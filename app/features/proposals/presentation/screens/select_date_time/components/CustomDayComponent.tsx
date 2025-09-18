import OrbidiText from '@app/common/components/OrbidiText';
import React, {memo} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {DateData} from 'react-native-calendars';
import tw from 'styles';
import {DayState} from 'react-native-calendars/src/types';

type CustomDayComponentProps = {
  date?: DateData;
  state?: DayState;
  onDayPress: (date?: DateData) => void;
  today: boolean;
  notRecommendedDate: Date;
  disabled?: boolean;
  isNotRecommended: boolean;
  isSelected: boolean;
};

const CustomDayComponent = memo(
  ({
    date,
    onDayPress,
    today,
    isNotRecommended,
    disabled,
    isSelected,
  }: CustomDayComponentProps) => {
    const isNotRecommendedSelected = isNotRecommended && isSelected;

    let bgColor = 'transparent';
    let textColor = disabled ? 'text-fgDisabled' : 'text-textPrimary';
    let border = 'border-2 rounded-[7px] border-transparent';

    if (isSelected) {
      bgColor = 'bgInteractive';
      textColor = 'text-white';
    }

    if (isNotRecommendedSelected) {
      border += ' border-bgInteractive';
    }
    return (
      <TouchableOpacity
        style={tw`flex-grow max-h-10`}
        disabled={disabled}
        onPress={_ => onDayPress(date)}>
        <View
          style={tw`flex-1 items-center justify-center ${border} rounded-[7px] bg-${bgColor}`}>
          <OrbidiText
            text={date?.day ? date.day.toString() : ''}
            style={tw`text-[15px] font-500 ${textColor} py-2 px-2.5`}
          />
          {today && (
            <View
              style={tw`w-[5px] h-[5px] bg-bgInteractive rounded-full absolute top-[3px] right-[3px]`}
            />
          )}
        </View>
      </TouchableOpacity>
    );
  },
);

export default CustomDayComponent;
