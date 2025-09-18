import {
  RecorderState,
  Waveform,
  type IWaveformRef,
} from '@simform_solutions/react-native-audio-waveform';
import {StyleProp, View, ViewStyle} from 'react-native';
import tw from 'styles';
import {useState, useEffect} from 'react';
import OrbidiText from '@app/common/components/OrbidiText';

interface AudioRecorderProps {
  audioPlayerRef: React.RefObject<IWaveformRef>;
  containerStyle?: StyleProp<ViewStyle>;
  recorderState?: RecorderState;
  showTime?: boolean;
}

export default function AudioRecorder({
  audioPlayerRef,
  recorderState,
  showTime = false,
  containerStyle,
}: AudioRecorderProps) {
  const isRecording = recorderState === RecorderState.recording;
  const shouldShowTime = showTime && isRecording;
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (shouldShowTime) {
      interval = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
    } else {
      setSeconds(0);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRecording]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formattedTime = `${minutes
    .toString()
    .padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;

  return (
    <View
      style={tw`flex-row flex-1 items-center overflow-hidden bg-white rounded-6 shadow-sm border border-lightGrayBorderColor gap-2.5 py-0 px-4`}>
      <Waveform
        mode={'live'}
        ref={audioPlayerRef}
        candleSpace={4}
        candleWidth={2.5}
        waveColor={tw.color('textSoft')}
        containerStyle={[tw`p-0 h-10 flex-1`, containerStyle]}
        candleHeightScale={4}
      />
      {shouldShowTime && (
        <OrbidiText
          style={tw`font-geistMedium text-xs leading-5 tracking-0 text-center text-textSoft text-darkBackground`}
          text={formattedTime}
        />
      )}
    </View>
  );
}
