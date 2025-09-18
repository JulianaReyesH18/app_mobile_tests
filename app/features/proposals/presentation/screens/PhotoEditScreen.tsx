import ProposalUtils from '@app/common/utils/ProposalUtils';
import {
  Canvas,
  Group,
  Image,
  ImageFormat,
  Path,
  Skia,
  useCanvasRef,
  useImage,
} from '@shopify/react-native-skia';
import React, {useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import {
  NativeSyntheticEvent,
  SafeAreaView,
  TextInput,
  TextInputChangeEventData,
  View,
} from 'react-native';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import tw from 'styles';
import EditProposalHeader from '../components/EditProposalHeader';
import PhotoEditActions from '../components/PhotoEditActions';
import FloatInput, {
  INPUT_BOX_HEIGHT,
  INPUT_BOX_WIDTH,
  MAX_CHARACTERS,
} from '../components/image_feedback/FloatInput';
import useCanvaDrawing from '../hooks/useCanvaDrawing';
import {useProposalsStore} from '../stores/proposalStore';

import {
  screenWidth,
  widthWithPadding,
} from '@app/common/constants/deviceConstants';
import {useKeyboard} from '@app/common/hooks/useKeyboard';
import {ProposalStackNavigation} from '@app/common/navigation/proposal_stack_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useNavigation} from '@react-navigation/native';
import Marker from '../components/image_feedback/Marker';
import {
  EditActions,
  useProposalImageFeedbackStore,
} from '../stores/proposalImageFeedback';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';

const imageHeight = (screenWidth * 4) / 3;

const PhotoEditScreen = () => {
  const {t} = useTranslation();
  const {currentProposal, editedProposalImage} = useProposalsStore();
  const image = ProposalUtils.getMainImage(currentProposal?.attachments!);
  const skiaImage = useImage(image);
  const canvasRef = useCanvasRef();
  const {goBack} = useNavigation<ProposalStackNavigation & StackNavigation>();

  const inputRef = React.createRef<TextInput>();
  const {showAlert} = userGlobalAlertStore();
  const {setEditedProposalImage} = useProposalsStore();

  const {
    currentEditAction,
    textInputValue,
    setTextInputValue,
    setCurrentEditAction,
  } = useProposalImageFeedbackStore();

  const {Keyboard} = useKeyboard({
    onKeyboardDidHide: () => {},
  });

  const handleCanvasTap = (id: string) => {
    Keyboard.dismiss();
    currentFloatInputId.current = id;
    inputRef.current?.focus();
  };

  const {
    markers,
    floatInputs,
    path,
    currentFloatInputId,
    clearDrawings,
    setFloatInputs,
    touchHandler,
    floatInputGestureHandler,
  } = useCanvaDrawing({
    currentEditAction,
    onCanvasTap: handleCanvasTap,
    inputRef,
  });

  const gesturesArray = floatInputs.map(() => Gesture.Tap());

  const handleSaveImage = () => {
    const editedImage = canvasRef.current?.makeImageSnapshot();
    if (editedImage) {
      const base64Image = editedImage.encodeToBase64(ImageFormat.PNG, 100);
      setEditedProposalImage(base64Image);
      setTextInputValue('');
      canvasRef.current?.redraw();
      showAlert({
        message: t('proposals.changeProposal.sucessSaveEditedImage'),
        type: 'success',
      });
      goBack();
    }
  };

  const getCanvaImage = () => {
    if (editedProposalImage) {
      const imageData = Skia.Data.fromBase64(editedProposalImage);
      const image = Skia.Image.MakeImageFromEncoded(imageData);
      return image;
    }
  };
  const canvaImage = getCanvaImage();

  const handleTextInputChange = (
    e: NativeSyntheticEvent<TextInputChangeEventData>,
  ) => {
    if (e.nativeEvent.text.length >= MAX_CHARACTERS) {
      return;
    }

    setTextInputValue(e.nativeEvent.text);
    const tappedTextBoxIdx = floatInputs.findIndex(
      textBox => textBox.key === currentFloatInputId.current,
    );

    if (tappedTextBoxIdx !== -1) {
      const newTextBox = {...floatInputs[tappedTextBoxIdx]};
      newTextBox.content = e.nativeEvent.text;
      const floatInputsClone = [...floatInputs];
      floatInputsClone[tappedTextBoxIdx] = newTextBox;
      setFloatInputs(floatInputsClone);
    }
  };

  useEffect(() => {
    if (currentEditAction === EditActions.clear) {
      clearDrawings();
      setCurrentEditAction(EditActions.none);
    }
  }, [currentEditAction]);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaView>
        <View style={tw`mt-4 mb-3.25`}>
          <EditProposalHeader
            title={t('proposals.changeProposal.requestChanges')}
          />
        </View>
        <View>
          <View
            style={[
              tw`absolute top-0 z-2 rounded-md mt-2 w-${screenWidth}px px-6 items-end`,
            ]}>
            <PhotoEditActions />
          </View>
          <View style={tw`flex items-center justify-center`}>
            <Canvas
              style={{
                width: widthWithPadding,
                height: imageHeight,
              }}
              ref={canvasRef}
              onTouch={touchHandler}>
              <Image
                image={canvaImage || skiaImage}
                fit="fitWidth"
                width={screenWidth}
                height={imageHeight}
              />
              <Group>
                <Path path={path} strokeWidth={2} style="stroke" />

                {floatInputs.map(t => (
                  <FloatInput content={t.content} x={t.x} y={t.y} key={t.key} />
                ))}
                {markers.map(marker => (
                  <Marker
                    x={marker.x}
                    y={marker.y}
                    number={marker.number}
                    key={marker.number}
                  />
                ))}
              </Group>
            </Canvas>
          </View>
          {floatInputs.map((floatInput, idx) => (
            <GestureDetector
              gesture={floatInputGestureHandler(gesturesArray[idx], floatInput)}
              key={floatInput.key}>
              <Animated.View
                style={{
                  position: 'absolute',
                  transform: [
                    {translateX: floatInput.x},
                    {translateY: floatInput.y},
                  ],
                  width: INPUT_BOX_WIDTH,
                  height: INPUT_BOX_HEIGHT,
                  zIndex: 0,
                }}
              />
            </GestureDetector>
          ))}
        </View>
        <View style={tw`px-6 items-center`}>
          <TextInput
            value={textInputValue}
            onChange={handleTextInputChange}
            ref={inputRef}
            style={{zIndex: 0, opacity: 0, height: 0}}
          />
          <PrimaryButton
            isSecondary={false}
            onPress={() => handleSaveImage()}
            horizontalPadding={0}
            buttonStyle={tw`rounded-80px`}
            containerStyle={tw`rounded-80px mt-4 w-full`}
            child={
              <View
                style={tw`flex-row items-center justify-center w-full rounded-full`}>
                <OrbidiText
                  text={t('proposals.changeProposal.saveImageButton')}
                  style={tw`text-white font-semibold text-center text-base`}
                />
              </View>
            }
          />
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
};
export default PhotoEditScreen;
