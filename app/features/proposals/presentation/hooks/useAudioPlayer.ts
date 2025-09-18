import {
  FinishMode,
  IWaveformRef,
  PermissionStatus,
  PlayerState,
  RecorderState,
  UpdateFrequency,
  useAudioPermission,
  useAudioPlayer as useWaveformAudioPlayer,
} from '@simform_solutions/react-native-audio-waveform';
import {useState} from 'react';

interface UseAudioPlayerProps {
  audioPlayerRef: React.RefObject<IWaveformRef>;
}
interface UseAudioRecorderProps {
  audioRecorderRef: React.RefObject<IWaveformRef>;
}

let currentPlayingRef: React.RefObject<IWaveformRef> | undefined;

function useAudioPlayer({audioPlayerRef}: UseAudioPlayerProps) {
  const {stopAllPlayers} = useWaveformAudioPlayer();
  const handlePlayPauseAction = async () => {
    const isRecording =
      currentPlayingRef?.current?.currentState === RecorderState.recording;

    if (isRecording) {
      return;
    }

    const startNewPlayer = async () => {
      currentPlayingRef = audioPlayerRef;

      const isPaused =
        audioPlayerRef.current?.currentState === PlayerState.paused;

      if (isPaused) {
        await audioPlayerRef.current?.resumePlayer();
      } else {
        await audioPlayerRef.current?.startPlayer({
          finishMode: FinishMode.stop,
        });
      }
    };

    // If no player or if current player is stopped just start the new player!
    const noCurrentPlayer =
      currentPlayingRef?.current === null ||
      currentPlayingRef?.current === undefined;

    const isStopped = [PlayerState.stopped, PlayerState.paused].includes(
      currentPlayingRef?.current?.currentState as PlayerState,
    );

    if (noCurrentPlayer || isStopped) {
      await startNewPlayer();
    } else {
      const isCurrentPlayerPlaying =
        currentPlayingRef?.current?.currentState === PlayerState.playing;

      if (isCurrentPlayerPlaying) {
        await currentPlayingRef?.current?.pausePlayer();
      }

      const isDifferentPlayer =
        currentPlayingRef?.current?.playerKey !==
        audioPlayerRef?.current?.playerKey;

      if (isDifferentPlayer) {
        await startNewPlayer();
      }
    }
  };

  const handleStopPlayback = async () => {
    stopAllPlayers();
  };

  const handleResetPlayer = () => {
    if (currentPlayingRef?.current?.currentState === PlayerState.playing) {
      currentPlayingRef?.current?.stopPlayer().then(() => {
        currentPlayingRef?.current?.startPlayer();
      });
      return;
    }

    currentPlayingRef?.current?.stopPlayer();
    audioPlayerRef.current?.stopPlayer();
  };

  return {handlePlayPauseAction, handleStopPlayback, handleResetPlayer};
}

function useAudioRecorder({audioRecorderRef}: UseAudioRecorderProps) {
  const [path, setPath] = useState<string | undefined>(undefined);
  const [recorderState, setRecorderState] = useState(RecorderState.stopped);
  const {checkHasAudioRecorderPermission, getAudioRecorderPermission} =
    useAudioPermission();

  const startRecording = () => {
    audioRecorderRef.current
      ?.startRecord({
        updateFrequency: UpdateFrequency.high,
      })
      .then(() => {
        setRecorderState(RecorderState.recording);
      })
      .catch(() => {
        setRecorderState(RecorderState.stopped);
      });
  };

  const handleCheckPermission = async () => {
    const hasRecorderPermission = await checkHasAudioRecorderPermission();

    const isRecorderPermissionGranted =
      hasRecorderPermission === PermissionStatus.granted;

    const isPermissionUndetermined =
      hasRecorderPermission === PermissionStatus.undetermined;

    if (isPermissionUndetermined) {
      const permissionStatus = await getAudioRecorderPermission();

      if (permissionStatus === PermissionStatus.granted) {
        currentPlayingRef = audioRecorderRef;
        return true;
      } else {
        return false;
      }
    } else if (isRecorderPermissionGranted) {
      currentPlayingRef = audioRecorderRef;
      return true;
    } else {
      return false;
    }
  };

  const handleRecorderAction = async (
    onStartRecording: () => void,
    onRejectedPermission: () => void,
  ) => {
    if (recorderState === RecorderState.stopped) {
      const isOtherPlayerPlaying =
        currentPlayingRef?.current?.currentState === PlayerState.playing;

      if (isOtherPlayerPlaying) {
        currentPlayingRef?.current?.stopPlayer();
      }

      const hasPermission = await handleCheckPermission();

      if (!hasPermission) {
        onRejectedPermission();
        return;
      }

      currentPlayingRef = audioRecorderRef;
      onStartRecording();
      startRecording();
    }
  };

  const cleanRecorder = () => {
    setPath(undefined);
  };

  const stopRecording = (onStopRecording?: (path: string) => void) => {
    const isNotRecording =
      audioRecorderRef.current?.currentState !== RecorderState.recording;

    if (isNotRecording) return;

    audioRecorderRef.current?.stopRecord().then(recordingPath => {
      setPath(recordingPath);
      setRecorderState(RecorderState.stopped);
      onStopRecording?.(recordingPath);
    });

    currentPlayingRef = undefined;
  };

  return {
    handleRecorderAction,
    path,
    setRecorderState,
    cleanRecorder,
    stopRecording,
    recorderState,
  };
}

export {useAudioPlayer, useAudioRecorder};
