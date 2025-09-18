import {View} from 'react-native';
import React, {RefObject, useCallback, useRef, useState} from 'react';
import {Control, useController} from 'react-hook-form';
import tw from 'styles';
import {IWaveformRef} from '@simform_solutions/react-native-audio-waveform';
import {
  useAudioPlayer,
  useAudioRecorder,
} from '@app/features/proposals/presentation/hooks/useAudioPlayer';
import AudioPlayer from '@app/features/proposals/presentation/components/AudioRecorder/AudioPlayer';
import {downloadTemporaryMediaFile} from '@app/common/utils/DownloadUtils';
import {useFocusEffect} from '@react-navigation/native';

interface FormAudioPlayerProps {
  control: Control<any>;
  fieldId: string;
}

export default function FormAudioPlayer({
  control,
  fieldId,
}: FormAudioPlayerProps) {
  const {field} = useController({control, name: fieldId});
  const audioPlayerRef = useRef<IWaveformRef>(null);
  const audioRecorderRef = useRef<IWaveformRef>(null);
  const [audioPath, setAudioPath] = useState<string | null>(
    field.value?.[0]?.path,
  );

  const hasRecordedAudio = !!audioPath;

  useFocusEffect(
    useCallback(() => {
      if (!field.value && !field.value?.[0]?.path) {
        setAudioPath(null);
        return;
      }

      if (field.value?.[0].path) {
        setAudioPath(field.value?.[0].path);
        return;
      }

      const fileName = field.value.split('/').pop();

      downloadTemporaryMediaFile(field.value, fileName).then(response => {
        setAudioPath(response ? response.path : null);
      });
    }, [field.value]),
  );

  const {handlePlayPauseAction, handleStopPlayback, handleResetPlayer} =
    useAudioPlayer({audioPlayerRef: audioPlayerRef as RefObject<IWaveformRef>});

  const {cleanRecorder} = useAudioRecorder({
    audioRecorderRef: audioRecorderRef as RefObject<IWaveformRef>,
  });

  if (!hasRecordedAudio) {
    return null;
  }

  const handleDeleteRecording = () => {
    cleanRecorder();
    field.onChange(null);
  };

  return (
    <View style={tw`w-full h-13 mt-0`}>
      <AudioPlayer
        key={audioPath}
        audioPath={audioPath}
        audioPlayerRef={audioPlayerRef as RefObject<IWaveformRef>}
        onPlayPause={handlePlayPauseAction}
        onStop={handleStopPlayback}
        onDelete={handleDeleteRecording}
        enableDelete
        onReset={handleResetPlayer}
        containerStyle={tw`rounded-4 gap-3 pt-3 pb-3 pl-2 border`}
        fillArrow={tw.color('primaryBase')}
        fillCircle={tw.color('primaryBase')}
        waveColor={tw.color('primaryBase')}
        iconSize={30}
        durationTextPosition="end"
        waveFormContainerStyle={tw`flex-0.8`}
      />
    </View>
  );
}
