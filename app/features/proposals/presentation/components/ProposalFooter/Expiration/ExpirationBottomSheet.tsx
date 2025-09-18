import OrbidiText from '@app/common/components/OrbidiText';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {t} from 'i18next';
import {useCallback} from 'react';
import {Pressable, View} from 'react-native';
import {Icon, Divider} from 'react-native-paper';
import tw from 'styles';

interface ConfirmChangesExpirationBottomSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetModal>;
}

export default function ExpirationBottomSheet({
  bottomSheetRef,
}: Readonly<ConfirmChangesExpirationBottomSheetProps>) {
  const iconsColor = tw.color('textPrimary');

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={2}
        opacity={0.8}
      />
    ),
    [],
  );

  const handleCloseBottomSheet = () => {
    bottomSheetRef.current?.close();
  };

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      index={0}
      enableDynamicSizing
      enableDismissOnClose={true}
      backdropComponent={renderBackdrop}
      handleComponent={null}>
      {() => (
        <BottomSheetView>
          <>
            <View
              style={tw`flex flex-row items-center justify-between py-6 px-8`}>
              <View style={tw`flex-row items-center gap-4`}>
                <Icon source="timer-outline" size={24} color={iconsColor} />
                <OrbidiText
                  text={t('proposals.timeToExpire.buttomSheet.title')}
                  style={tw`text-xl font-geistMedium text-titlePrimary leading-8`}
                />
              </View>
              <Pressable onPress={handleCloseBottomSheet}>
                <CloseIcon fill={iconsColor} width={24} height={24} />
              </Pressable>
            </View>
            <Divider />
            <View style={tw`px-6 pt-4 pb-9`}>
              <OrbidiText
                text={t('proposals.timeToExpire.buttomSheet.subtitle')}
                style={tw`text-textPrimary px-1 text-sm leading-5 mb-6.5 text-justify font-geistMedium`}
              />
              <OrbidiText
                text={t('proposals.timeToExpire.buttomSheet.body')}
                style={tw`text-textSoft px-1 text-sm leading-5 mb-6.5 text-justify `}
              />
            </View>
          </>
        </BottomSheetView>
      )}
    </BottomSheetModal>
  );
}
