import {View} from 'react-native';

import OrbidiText from '@app/common/components/OrbidiText';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import tw from 'styles';

type DateDividerProps = {
  date: string;
};

const DateDivider = ({date}: DateDividerProps) => {
  const text = DateTimeUtils.formatDateTime(new Date(date), {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <View style={tw`flex-row w-full items-center justify-between my-4`}>
      <View style={tw`flex-0.45 h-1px bg-textSub rounded-lg`} />
      <OrbidiText
        text={text}
        style={tw`text-12px text-textSub font-geistMedium`}
      />
      <View style={tw`flex-0.45 h-1px bg-textSub rounded-lg`} />
    </View>
  );
};

export default DateDivider;
