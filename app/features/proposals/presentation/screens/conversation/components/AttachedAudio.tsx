import {downloadTemporaryMediaFile} from '@app/common/utils/DownloadUtils';
import AudioPlayer from '@app/features/proposals/presentation/components/AudioRecorder/AudioPlayer';
import {useAudioPlayer} from '@app/features/proposals/presentation/hooks/useAudioPlayer';
import {useFocusEffect} from '@react-navigation/native';
import {Skeleton} from '@rneui/base';
import {IWaveformRef} from '@simform_solutions/react-native-audio-waveform';
import React, {useCallback, useRef, useState} from 'react';
import tw from 'styles';

interface AttachedAudioProps {
  url: string;
  fileName: string;
  setEnableScroll?: (enable: boolean) => void;
}

export default function AttachedAudio({
  url,
  fileName,
  setEnableScroll,
}: Readonly<AttachedAudioProps>) {
  const [path, setPath] = useState<string | null>(null);
  const audioPlayerRef = useRef<IWaveformRef>(null);
  const {handlePlayPauseAction, handleStopPlayback, handleResetPlayer} =
    useAudioPlayer({
      audioPlayerRef,
    });

  useFocusEffect(
    useCallback(() => {
      const isLoading = !path;

      if (isLoading) {
        downloadTemporaryMediaFile(url, fileName).then(response => {
          setPath(response ? response.path : null);
        });
      }
    }, [path]),
  );

  const handleStopPlayer = () => {
    handleStopPlayback();
    setPath(null);
  };

  const handlePanStateChange = (panMoving: boolean) => {
    if (setEnableScroll) {
      setEnableScroll(!panMoving);
    }
  };

  if (!path) {
    return <Skeleton style={tw`w-full h-10 rounded-2 mb-2`} />;
  }

  return (
    <AudioPlayer
      audioPath={path}
      audioPlayerRef={audioPlayerRef}
      onPlayPause={handlePlayPauseAction}
      onStop={handleStopPlayer}
      onReset={handleResetPlayer}
      containerStyle={tw`mb-2 rounded-2 border-0`}
      onPanStateChange={handlePanStateChange}
    />
  );
}
