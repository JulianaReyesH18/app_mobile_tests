import MicrophoneIcon from '@app/common/components/icons/MicrophoneIcon';
import {
  IWaveformRef,
  RecorderState,
} from '@simform_solutions/react-native-audio-waveform';
import React, {useRef, useState} from 'react';
import {Animated, Pressable, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {ActivityIndicator, Icon} from 'react-native-paper';
import tw from 'styles';
import {useAudioPlayer, useAudioRecorder} from '../../hooks/useAudioPlayer';
import AudioPlayer from './AudioPlayer';
import AudioRecorder from './AudioRecorder';
import {Linking} from 'react-native';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useTranslation} from 'react-i18next';
import OrbidiText from '@app/common/components/OrbidiText';
interface RecordManagerProps {
  enableRecording: boolean;
  disableSendMessage: boolean;
  onRecordingStart?: () => void;
  onRecordingStop?: (path: string) => void;
  onDeleteRecording?: () => void;
  onSubmit: (onSuccess?: () => void) => void;
  children: React.ReactNode;
  isLoading?: boolean;
}

export default function RecordManager({
  enableRecording,
  disableSendMessage,
  onDeleteRecording,
  onRecordingStart,
  onRecordingStop,
  onSubmit,
  children,
  isLoading,
}: RecordManagerProps) {
  const [isVisibleInput, setIsVisibleInput] = useState(true);
  const {showAlert, hideAlert} = userGlobalAlertStore();
  const {t} = useTranslation();

  const audioRecorderRef = useRef<IWaveformRef>(null);
  const {
    handleRecorderAction,
    path,
    stopRecording,
    cleanRecorder,
    recorderState,
  } = useAudioRecorder({
    audioRecorderRef,
  });

  const audioPlayerRef = useRef<IWaveformRef>(null);
  const {handlePlayPauseAction, handleStopPlayback, handleResetPlayer} =
    useAudioPlayer({
      audioPlayerRef,
    });

  const isRecording = recorderState === RecorderState.recording;
  const hasRecordedAudio = !!path && !isRecording;
  const enableSubmit = !disableSendMessage || hasRecordedAudio;

  const buttonGradientStart = 'primaryBtnGradientStart';
  const buttonGradientEnd = 'darkBackground';

  const playerFlexAnim = useRef(new Animated.Value(0)).current;
  const inputFlexAnim = useRef(new Animated.Value(1)).current;

  const toggleInput = (showInput: boolean) => {
    if (showInput) {
      setIsVisibleInput(showInput);
    }

    const inputAnimation = Animated.timing(inputFlexAnim, {
      toValue: showInput ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    });

    const audioPlayerAnimation = Animated.timing(playerFlexAnim, {
      toValue: showInput ? 0 : 1,
      duration: 300,
      useNativeDriver: false,
    });

    Animated.parallel([inputAnimation, audioPlayerAnimation]).start(() =>
      setIsVisibleInput(showInput),
    );
  };

  const handleDeleteRecording = () => {
    handleStopPlayback();
    toggleInput(true);

    cleanRecorder();
    onDeleteRecording?.();
  };

  const handleStartRecording = () => {
    if (enableRecording && !hasRecordedAudio && !enableSubmit) {
      const handleRecording = () => {
        toggleInput(false);
        onRecordingStart?.();
      };

      const handleDeniedPermission = () => {
        showAlert({
          showIcon: true,
          title: t('common.permissionDenied'),
          message: t('common.microphonePermissionDenied'),
          type: 'error',
          timeout: 5000,
          actionComponent: (
            <Pressable
              onPress={() => {
                hideAlert();
                Linking.openSettings();
              }}>
              <OrbidiText text={t('common.openSettings')} />
            </Pressable>
          ),
        });
      };

      handleRecorderAction(handleRecording, handleDeniedPermission);
    }
  };

  const handleStopRecording = () => {
    stopRecording(onRecordingStop);
  };

  const handleSubmit = () => {
    if (enableSubmit) {
      onSubmit(handleDeleteRecording);
    }
  };

  const submitButtonIcon = enableSubmit ? (
    <Icon source="send" size={24} color="#fff" />
  ) : (
    <MicrophoneIcon />
  );

  return (
    <>
      <Animated.View
        style={[
          tw`flex-row ${!isVisibleInput ? 'hidden' : ''}`,
          {flex: inputFlexAnim},
        ]}>
        {children}
      </Animated.View>
      <Animated.View
        style={[tw`max-w-[100%] flex-row ml-auto`, {flex: playerFlexAnim}]}>
        {hasRecordedAudio && (
          <AudioPlayer
            audioPath={path}
            audioPlayerRef={audioPlayerRef}
            onPlayPause={handlePlayPauseAction}
            onStop={handleStopPlayback}
            onDelete={handleDeleteRecording}
            enableDelete
            onReset={handleResetPlayer}
          />
        )}
        <View
          style={tw`${isRecording ? 'flex-1 w-full' : 'w-0 overflow-hidden'}`}>
          <AudioRecorder audioPlayerRef={audioRecorderRef} />
        </View>
      </Animated.View>
      <TouchableOpacity
        onPress={handleSubmit}
        disabled={!audioRecorderRef.current?.currentState}
        onLongPress={handleStartRecording}
        onPressOut={handleStopRecording}
        delayLongPress={200}>
        <LinearGradient
          colors={[
            tw.color(buttonGradientStart)!,
            tw.color(buttonGradientEnd)!,
          ]}
          style={[tw`rounded-full ml-2`]}>
          <View
            style={tw`w-44px h-44px items-center justify-center rounded-full border-t-2 border-lightGrayBorderColor`}>
            {isLoading ? (
              <ActivityIndicator size={24} color={'white'} />
            ) : (
              submitButtonIcon
            )}
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </>
  );
}
