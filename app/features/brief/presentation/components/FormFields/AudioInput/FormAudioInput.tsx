import React, {useEffect, useRef, useState} from 'react';
import {Animated, View, TouchableOpacity, Linking} from 'react-native';
import {Control} from 'react-hook-form';
import {IconButton} from 'react-native-paper';
import OrbidiText from '@app/common/components/OrbidiText';
import tw from 'styles';
import {
  IWaveformRef,
  RecorderState,
} from '@simform_solutions/react-native-audio-waveform';
import {useAudioRecorder} from '@app/features/proposals/presentation/hooks/useAudioPlayer';
import AudioRecorder from '@app/features/proposals/presentation/components/AudioRecorder/AudioRecorder';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useTranslation} from 'react-i18next';
import {AudioBriefFieldValue} from '@app/features/brief/domain/entities/brief';
import FormAudioPlayer from './FormAudioPlayer';
import {useKeyboard} from '@app/common/hooks/useKeyboard';

const Pulse = require('react-native-pulse').default;
const MAX_AUDIO_DURATION = 120;

interface FormAudioInputProps {
  name: string;
  control: Control<any>;
  onChange: (value: any) => void;
  value: [AudioBriefFieldValue] | string;
  label?: string;
}

const FormAudioInput = ({
  onChange,
  control,
  label,
  value,
  name,
}: FormAudioInputProps) => {
  const audioRecorderRef = useRef<IWaveformRef>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const {Keyboard} = useKeyboard({});

  const {
    handleRecorderAction,
    stopRecording,
    cleanRecorder,
    recorderState,
    path,
  } = useAudioRecorder({audioRecorderRef});

  const {showAlert, hideAlert} = userGlobalAlertStore();
  const {t} = useTranslation();

  const [_isVisibleInput, setIsVisibleInput] = useState(true);
  const playerFlexAnim = useRef(new Animated.Value(0)).current;
  const inputFlexAnim = useRef(new Animated.Value(1)).current;

  const isRecording = recorderState === RecorderState.recording;
  const hasRecordedAudio = !path && !!value;

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isRecording) {
      timeoutRef.current = setTimeout(() => {
        stopRecording();
      }, MAX_AUDIO_DURATION * 1000);
    } else {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }
  }, [isRecording]);

  const toggleInput = (showInput: boolean) => {
    if (showInput) setIsVisibleInput(showInput);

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

  const handleSendRecording = async () => {
    if (isRecording) {
      await new Promise<void>(resolve => {
        stopRecording(recordingPath => {
          if (recordingPath) {
            onChange([
              {
                name: recordingPath.split('/').pop() || '',
                extension: recordingPath.split('.').pop() || '',
                path: recordingPath,
              },
            ]);
          }
          resolve();
        });
      });
    } else {
      onChange([
        {
          name: path?.split('/').pop() || '',
          extension: path?.split('.').pop() || '',
          path: path,
        },
      ]);
    }
    toggleInput(true);
    cleanRecorder();
  };

  const handleStartRecording = () => {
    if (!hasRecordedAudio && !isRecording) {
      const handleRecording = () => {
        Keyboard.dismiss();
        toggleInput(false);
      };

      const handleDeniedPermission = () => {
        showAlert({
          showIcon: true,
          title: t('common.permissionDenied'),
          message: t('common.microphonePermissionDenied'),
          type: 'error',
          timeout: 5000,
          actionComponent: (
            <TouchableOpacity
              onPress={() => {
                hideAlert();
                Linking.openSettings();
              }}>
              <OrbidiText text={t('common.openSettings')} />
            </TouchableOpacity>
          ),
        });
      };

      handleRecorderAction(handleRecording, handleDeniedPermission);
    }
  };

  const handlePressRecordingButton = () => {
    if (isRecording) {
      handleSendRecording();
    } else {
      handleStartRecording();
    }
  };

  const audioPath = Array.isArray(value) ? value?.[0]?.path : value;
  const audioName = Array.isArray(value)
    ? value?.[0]?.name
    : value?.split('/').pop();

  const showLabelText = !value && !isRecording;

  return (
    <View style={tw`items-center mb-9`}>
      <Animated.View style={tw`max-w-full flex-row`}>
        <View style={tw`max-w-full flex-row`}>
          {hasRecordedAudio ? (
            <FormAudioPlayer control={control} fieldId={name} />
          ) : (
            <View
              style={tw`${
                isRecording ? 'w-full h-12' : 'h-0 overflow-hidden'
              }`}>
              <AudioRecorder
                audioPlayerRef={audioRecorderRef}
                recorderState={recorderState}
                showTime={true}
                containerStyle={tw`h-20 overflow-hidden`}
              />
            </View>
          )}
        </View>
      </Animated.View>

      <View
        style={tw`flex-col items-center ${showLabelText ? 'mt-0' : 'mt-8'}`}>
        {showLabelText && (
          <View style={tw`h-6 w-full mb-10`}>
            <OrbidiText
              style={tw`text-textSoft font-geistRegular text-sm tracking-0 text-center
              
              ${showLabelText ? 'flex' : 'hidden'}
            `}
              text={label}
            />
          </View>
        )}
        <View style={tw`flex-row gap-9 items-center justify-center`}>
          <View style={tw`items-center relative`}>
            {isRecording && (
              <View style={tw`absolute top-1/2 left-1/2 z-0`}>
                <Pulse
                  key={`pulse-${Date.now()}`}
                  color="royalblue"
                  numPulses={3}
                  diameter={150}
                  speed={10}
                  duration={400}
                  initialDiameter={80}
                />
              </View>
            )}
            <TouchableOpacity
              style={tw`relative items-center justify-center rounded-full gap-0 border border-${
                !audioPath ? 'softBlue' : 'grayLight'
              } bg-${
                !audioPath ? 'brief-audioField-blueDd' : 'grayLight'
              } w-26 h-26 p-8 z-99`}
              activeOpacity={1}
              onPress={handlePressRecordingButton}
              delayLongPress={200}
              disabled={!!audioName}>
              <IconButton
                icon={isRecording ? 'checkbox-blank' : 'microphone'}
                size={32}
                iconColor="#222"
              />
            </TouchableOpacity>
          </View>
        </View>
        <OrbidiText
          text={t('brief.audio.messageSentFeedback')}
          style={tw`text-textSoft font-geistMedium text-sm text-center mt-4 ${
            audioPath ? 'flex' : 'hidden'
          }`}
        />
      </View>
    </View>
  );
};

export default FormAudioInput;
