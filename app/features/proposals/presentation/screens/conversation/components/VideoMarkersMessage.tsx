import OrbidiText from '@app/common/components/OrbidiText';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import StringUtils from '@app/common/utils/StringUtils';
import {View} from 'react-native';
import tw from 'styles';

interface VideoMarkersMessageProps {
  markers: {
    start_second: number;
    end_second: number;
    content: string;
  }[];
}

export default function VideoMarkersMessage({
  markers,
}: Readonly<VideoMarkersMessageProps>) {
  return (
    <View
      style={tw`bg-titlePrimary p-3 rounded-lg m-3 gap-1 w-${
        widthWithPadding * 0.8 - 30
      }px opacity-75`}>
      {markers.map((marker, index) => {
        const startTimeLabel = DateTimeUtils.secondsToMinuteSecondFormat(
          marker.start_second.toString(),
        );

        const endTimeLabel = DateTimeUtils.secondsToMinuteSecondFormat(
          marker.end_second.toString(),
        );

        const timeLabel =
          startTimeLabel !== endTimeLabel
            ? `${startTimeLabel} - ${endTimeLabel}`
            : startTimeLabel;

        const message = StringUtils.capitilizeFirstLetter(marker.content);

        return (
          <View
            key={`${marker.start_second}-${marker.end_second}-${index}`}
            style={tw`flex flex-row items-start justify-between gap-1`}>
            <OrbidiText
              text={`${timeLabel}`}
              style={tw`font-geistSemiBold text-sm text-white`}
              numberOfLines={1}
            />
            <OrbidiText
              text={message}
              style={tw`text-sm text-white flex-1 flex-wrap`}
            />
          </View>
        );
      })}
    </View>
  );
}
