import React, {useCallback} from 'react';
import {Platform, TouchableOpacity, View} from 'react-native';
import {Button} from 'react-native-paper';
import ColorPicker, {Panel1, HueSlider} from 'reanimated-color-picker';
import {runOnJS} from 'react-native-reanimated';
import {useTranslation} from 'react-i18next';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import PrimaryButton, {ButtonType} from '@app/common/components/PrimaryButton';
import {BriefColorPickerValues} from '@app/features/brief/domain/entities/brief';
import StringUtils from '@app/common/utils/StringUtils';
import {OrbidiBottomSheetTextInput} from '@app/common/components/OrbidiBottomSheetTextInput';

interface CancellationFlowBottomSheetProps {
  bottomSheetModalRef: React.RefObject<BottomSheetModal>;
  onClose?: () => void;
  selectedColor: BriefColorPickerValues;
  setSelectedColor: (color: BriefColorPickerValues) => void;
  onSaveColor: () => void;
  onDeleteColor: () => void;
}

export const ColorPickerBottomSheet = ({
  bottomSheetModalRef,
  onClose,
  selectedColor,
  setSelectedColor,
  onSaveColor,
  onDeleteColor,
}: CancellationFlowBottomSheetProps) => {
  const insets = useSafeAreaInsets();
  const {t} = useTranslation();

  const isValid = StringUtils.isValidHex(selectedColor?.value);

  const handleClose = () => {
    bottomSheetModalRef.current?.close();
    onClose?.();
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={1}
        opacity={0.6}
        onPress={handleClose}
      />
    ),
    [],
  );

  const onSelectColor = ({hex}: {hex: string}) => {
    'worklet';
    runOnJS(setSelectedColor)({
      ...selectedColor,
      value: hex.toUpperCase(),
    });
  };

  const handleChangeColorText = (text: string) => {
    setSelectedColor({
      ...selectedColor,
      value: StringUtils.getSanitizedColorValue(text),
    });
  };

  return (
    <BottomSheetModal
      handleComponent={null}
      ref={bottomSheetModalRef}
      backdropComponent={renderBackdrop}
      enableContentPanningGesture={false}
      keyboardBlurBehavior="restore"
      topInset={insets.top}>
      <BottomSheetScrollView style={tw`flex-1 pb-4`}>
        <View
          style={tw`py-6 px-5 flex-row items-center justify-between border-b border-tagNeutralBorder`}>
          <OrbidiText
            style={tw`text-titlePrimary text-lg font-geistMedium text-xl flex-1`}
            text={t('brief.colorPicker.bottomSheet.title')}
          />
          <CloseIcon width={24} height={24} onPress={handleClose} />
        </View>

        <View style={tw`gap-y-6 px-7 mt-8 mb-6`}>
          <ColorPicker value={selectedColor?.value} onComplete={onSelectColor}>
            <Panel1
              style={tw`mb-6 mx-auto w-[295px] h-[295px]`}
              thumbSize={24}
            />
            <HueSlider
              sliderThickness={12}
              thumbSize={24}
              thumbStyle={tw`border border-white`}
            />
          </ColorPicker>
          {Platform.OS === 'ios' ? (
            <OrbidiBottomSheetTextInput
              value={StringUtils.normalizeColorValue(selectedColor?.value)}
              maxLength={7}
              autoCapitalize={'characters'}
              onChangeText={handleChangeColorText}
              containerStyle={tw`py-3`}
              startChild={
                <View
                  style={[
                    tw`w-6 h-6 rounded-full overflow-hidden mr-2`,
                    {
                      backgroundColor: selectedColor?.value,
                    },
                  ]}
                />
              }
            />
          ) : (
            <OrbidiTextInput
              value={StringUtils.normalizeColorValue(selectedColor?.value)}
              maxLength={7}
              autoCapitalize={'characters'}
              onChangeText={handleChangeColorText}
              startChild={
                <View
                  style={[
                    tw`w-6 h-6 rounded-full overflow-hidden`,
                    {
                      backgroundColor: selectedColor?.value,
                    },
                  ]}
                />
              }
            />
          )}
        </View>
        <TouchableOpacity style={tw`mt-3 px-7`} onPress={onDeleteColor}>
          <Button
            style={tw`rounded-2 border border-tagRedIcon`}
            mode={'outlined'}>
            <OrbidiText
              text={t('brief.colorPicker.bottomSheet.deleteButton')}
              style={tw`text-base font-geistMedium text-tagRedText`}
            />
          </Button>
        </TouchableOpacity>

        <PrimaryButton
          disabled={!isValid}
          onPress={onSaveColor}
          containerStyle={tw`mt-3 rounded-2 border-0 mx-7 mb-6`}
          type={ButtonType.PRIMARY}
          text={t('brief.colorPicker.bottomSheet.addButton')}
        />
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
};
