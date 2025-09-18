import {TapGestureHandlerEventPayload} from 'react-native-gesture-handler';
import {useRef, useState} from 'react';
import {
  INPUT_BOX_HEIGHT,
  INPUT_BOX_WIDTH,
} from '../components/image_feedback/FloatInput';
import {
  Skia,
  SkiaDomView,
  TouchInfo,
  useTouchHandler,
} from '@shopify/react-native-skia';
import {
  CurrentEditAction,
  EditActions,
  useProposalImageFeedbackStore,
} from '../stores/proposalImageFeedback';
import {BaseGesture} from 'react-native-gesture-handler/lib/typescript/handlers/gestures/gesture';
import {Keyboard, TextInput} from 'react-native';

export interface IPath {
  segments: string[];
  color?: string;
}
export type MarkersType = {
  x: number;
  y: number;
  number: number;
};

export type FloatInputType = {
  key: string;
  x: number;
  y: number;
  content: string;
};

interface UseCanvaDrawingProps {
  currentEditAction: CurrentEditAction;
  onCanvasTap?: (id: string) => void;
  inputRef: React.RefObject<TextInput>;
  canvasRef: React.RefObject<SkiaDomView>;
}

const useCanvaDrawing = ({
  onCanvasTap,
  inputRef,
  canvasRef,
}: UseCanvaDrawingProps) => {
  const [floatInputs, setFloatInputs] = useState<FloatInputType[]>([]);
  const [markers, setMarkers] = useState<MarkersType[]>([]);
  const currentFloatInputId = useRef('');
  const [path] = useState(Skia.Path.Make());
  const {currentEditAction, setTextInputValue} =
    useProposalImageFeedbackStore();
  const isFloatInputActive = currentEditAction === EditActions.text;
  const isMarkerActive = currentEditAction === EditActions.marker;

  const touchHandler = useTouchHandler(
    {
      onStart: (touchInfo: TouchInfo) => {
        if (!isFloatInputActive && Keyboard.isVisible()) {
          inputRef.current?.blur!();
        }

        const {x, y} = touchInfo;
        if (currentEditAction === EditActions.draw) {
          path.moveTo(x, y);
        }

        if (isFloatInputActive && !Keyboard.isVisible()) {
          const newfloatInputs = [...floatInputs];
          const floatInputId = `ID: ${newfloatInputs.length + Math.random()}`;
          newfloatInputs.push({
            key: floatInputId,
            x: x - INPUT_BOX_WIDTH / 2,
            y: y - INPUT_BOX_HEIGHT / 2,
            content: '',
          });

          setTextInputValue('');
          onCanvasTap && onCanvasTap(floatInputId);
          setFloatInputs(newfloatInputs);

          currentFloatInputId.current = floatInputId;
          inputRef.current?.focus!();
          return;
        }

        if (isMarkerActive) {
          const newMarkers = [...markers];
          newMarkers.push({
            x: x,
            y: y,
            number: newMarkers.length + 1,
          });
          setMarkers(newMarkers);
        }
      },
      onActive: (touchInfo: TouchInfo) => {
        if (currentEditAction === EditActions.draw) {
          const {x, y} = touchInfo;
          path.lineTo(x, y);
        }
      },
      onEnd: () => {
        if (isFloatInputActive && !Keyboard.isVisible()) {
          inputRef.current?.focus!();
        }

        if (Keyboard.isVisible()) {
          inputRef.current?.blur!();
        }
      },
    },
    [currentEditAction, floatInputs, markers, onCanvasTap],
  );

  const floatInputGestureHandler = (
    gesture: BaseGesture<TapGestureHandlerEventPayload>,
    floatInput: FloatInputType,
  ) => {
    return gesture.onStart(() => {
      console.log('here');
      currentFloatInputId.current = floatInput.key;
      inputRef.current?.focus!();
      setTextInputValue(floatInput.content);
    });
  };

  const clearDrawings = () => {
    setFloatInputs([]);
    setMarkers([]);
    path.reset();
    if (canvasRef?.current) {
      canvasRef.current?.redraw();
    }
  };

  return {
    markers,
    floatInputs,
    currentFloatInputId,
    path,
    clearDrawings,
    setFloatInputs,
    touchHandler,
    floatInputGestureHandler,
  };
};

export default useCanvaDrawing;
