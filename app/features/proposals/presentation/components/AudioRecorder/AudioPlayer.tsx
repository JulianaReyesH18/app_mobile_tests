import AudioPlayIcon from '@app/common/components/icons/AudioPlayIcon';
import AudioStopIcon from '@app/common/components/icons/AudioStopIcon';
import TrashIcon from '@app/common/components/icons/TrashIcon';
import {useFocusEffect} from '@react-navigation/native';
import {
  PlayerState,
  Waveform,
  type IWaveformRef,
} from '@simform_solutions/react-native-audio-waveform';
import {useCallback, useEffect, useState} from 'react';
import {Pressable, StyleProp, View, ViewStyle} from 'react-native';
import tw from 'styles';
import AudioDurationText from './AudioDurationText';
interface AudioPlayerProps {
  audioPlayerRef: React.RefObject<IWaveformRef>;
  containerStyle?: StyleProp<ViewStyle>;
  audioPath: string;
  onPlayPause: () => void;
  onStop: () => void;
  onReset: () => void;
  onDelete?: () => void;
  enableDelete?: boolean;
  onPanStateChange?: (panMoving: boolean) => void;
  fillCircle?: string;
  fillArrow?: string;
  waveColor?: string;
  iconSize?: number;
  durationTextPosition?: 'start' | 'end';
  waveFormContainerStyle?: StyleProp<ViewStyle>;
}

export default function AudioPlayer({
  containerStyle,
  audioPath,
  audioPlayerRef,
  onPlayPause,
  onStop,
  onReset,
  onDelete,
  enableDelete,
  onPanStateChange,
  fillCircle,
  fillArrow,
  iconSize = 20,
  waveColor = tw.color('textSoft'),
  durationTextPosition = 'start',
}: AudioPlayerProps) {
  const [playerState, setPlayerState] = useState<PlayerState>(
    PlayerState.stopped,
  );

  const [isLoading, setIsLoading] = useState(true);
  const [duration, setDuration] = useState<number>();
  const [playerProgress, setPlayerProgress] = useState<number>();
  const [isMoving, setIsMoving] = useState(false);
  const isPaused = playerState === PlayerState.paused;
  const isStopped = playerState === PlayerState.stopped;

  const showPlayButton = isPaused || isStopped;

  const showFullDuration = isStopped;

  useFocusEffect(
    useCallback(() => {
      return () => {
        onStop();
      };
    }, []),
  );

  useEffect(() => {
    const shouldResetPlayer = !isMoving && playerProgress === 0;
    if (shouldResetPlayer) {
      onReset();
    }
  }, [isMoving, playerProgress]);

  return (
    <View
      style={[
        tw`flex-row flex-1 items-center bg-white rounded-6 shadow-sm border border-lightGrayBorderColor gap-2.5 py-0 px-4 min-h-10`,
        containerStyle,
      ]}>
      <Pressable style={[tw`p-1`]} onPress={onPlayPause} disabled={isLoading}>
        {showPlayButton ? (
          <AudioPlayIcon
            fillCircle={fillCircle}
            fillArrow={fillArrow}
            width={iconSize}
            height={iconSize}
          />
        ) : (
          <AudioStopIcon
            fillCircle={fillCircle}
            fillArrow={fillArrow}
            width={iconSize}
            height={iconSize}
          />
        )}
      </Pressable>
      {duration !== undefined && durationTextPosition === 'start' && (
        <AudioDurationText
          duration={showFullDuration ? duration : playerProgress ?? 0}
        />
      )}
      <Waveform
        mode={'static'}
        ref={audioPlayerRef}
        path={audioPath}
        candleSpace={4}
        candleWidth={2.5}
        scrubColor={tw.color('stateFeature')}
        waveColor={waveColor}
        onPlayerStateChange={state => setPlayerState(state)}
        containerStyle={[tw`p-0 h-10 flex-1`]}
        candleHeightScale={4}
        onCurrentProgressChange={(currentProgress, songDuration) => {
          setPlayerProgress(currentProgress);
          if (duration !== songDuration) {
            setDuration(songDuration);
          }
        }}
        onChangeWaveformLoadState={state => {
          setIsLoading(state);
        }}
        onPanStateChange={panMoving => {
          onPanStateChange?.(panMoving);
          setIsMoving(panMoving);
        }}
      />
      {duration !== undefined && durationTextPosition === 'end' && (
        <AudioDurationText
          duration={showFullDuration ? duration : playerProgress ?? 0}
        />
      )}
      {enableDelete && (
        <Pressable style={[tw`p-1`]} onPress={onDelete}>
          <TrashIcon fill={tw.color('textSoft')} />
        </Pressable>
      )}
    </View>
  );
}
