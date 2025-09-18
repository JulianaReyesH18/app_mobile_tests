import OrbidiText from '@app/common/components/OrbidiText';
import {View} from 'react-native';
import tw from 'styles';

type FeedbackCounterProps = {
  limit?: number;
  done?: number;
};

export default function FeedbackCounter({
  limit = 0,
  done = 0,
}: Readonly<FeedbackCounterProps>) {
  const hasAvailableFeedback = done < limit;

  const isAvailable = (index: number) => index > done - 1;

  const getBgColor = (index: number) => {
    if (!hasAvailableFeedback) {
      return 'red';
    }

    if (isAvailable(index)) {
      return 'inactive-background';
    }

    return 'black';
  };

  return (
    <View style={tw`min-h-2 flex-row items-center justify-center`}>
      <OrbidiText
        text={`${done}/${limit}`}
        style={tw`mr-1 text-gray font-geistRegular text-3.5`}
      />
      {Array.from(Array(limit).keys(), (_, index) => (
        <View
          key={index}
          style={[
            tw`mx-0.5 max-w-8 h-1 bg-${getBgColor(index)} rounded w-[${
              (1 / limit) * 100
            }%]`,
          ]}
        />
      ))}
    </View>
  );
}
