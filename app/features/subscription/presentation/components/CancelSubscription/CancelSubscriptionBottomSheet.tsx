import OrbidiText from '@app/common/components/OrbidiText';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, {useCallback, useEffect} from 'react';
import {ScrollView, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';
import {useKeyboard} from '@app/common/hooks/useKeyboard';

interface CancellationFlowBottomSheetProps {
  bottomSheetModalRef: React.RefObject<BottomSheetModal>;
  children?: React.ReactNode;
  title?: string;
  onClose?: () => void;
}

export const CancelSubscriptionBottomSheet = ({
  bottomSheetModalRef,
  children,
  title,
  onClose,
}: CancellationFlowBottomSheetProps) => {
  const scrollViewRef = React.useRef<ScrollView>(null);

  const insets = useSafeAreaInsets();
  const {isKeyboardVisible} = useKeyboard({});

  useEffect(() => {
    if (isKeyboardVisible) {
      scrollViewRef.current?.scrollToEnd();
    }
  }, [isKeyboardVisible]);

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

  const handleClose = () => {
    bottomSheetModalRef.current?.close();
    onClose?.();
  };

  return (
    <BottomSheetModal
      index={0}
      topInset={insets.top}
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      handleComponent={null}
      ref={bottomSheetModalRef}
      enableDynamicSizing
      backdropComponent={renderBackdrop}
      enableContentPanningGesture={false}>
      <BottomSheetView style={tw`pb-[${insets.bottom}]`}>
        <View style={tw`pt-6 px-5 flex-row items-center justify-between`}>
          {!!title && (
            <OrbidiText
              style={tw`text-titlePrimary text-lg font-geistMedium text-xl flex-1`}
              text={title}
            />
          )}
          <CloseIcon
            fill={tw.color('black')}
            width={24}
            height={24}
            onPress={handleClose}
          />
        </View>
        <View
          style={tw`px-5 android:pb-4 ${
            isKeyboardVisible ? 'android:mb-15 ios:mb-8' : ''
          }`}>
          {children}
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
};
