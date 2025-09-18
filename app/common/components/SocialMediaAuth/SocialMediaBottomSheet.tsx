import React, {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Icon, Divider} from 'react-native-paper';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton, {ButtonType} from '@app/common/components/PrimaryButton';
import ChangesIcon from '@app/common/components/icons/ChangesIcon';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import tw from 'styles';

interface ConfirmChangesBottomSheetProps {
  onConfirm?: () => void;
  bottomSheetModalRef: React.RefObject<BottomSheetModal>;
  socialMediaName?: string;
  loading?: boolean;
}

export const SocialMediaBottomSheet = ({
  onConfirm = () => null,
  bottomSheetModalRef,
  socialMediaName,
  loading,
}: Readonly<ConfirmChangesBottomSheetProps>) => {
  const {t} = useTranslation();
  const snapPoints = useMemo(() => ['30%', '40%'], []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={1}
        opacity={0.8}
        snapPoints={snapPoints}
      />
    ),
    [],
  );

  const handleCloseBottomSheet = () => {
    bottomSheetModalRef.current?.close();
  };

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={0}
      enableDynamicSizing
      enableDismissOnClose={true}
      backdropComponent={renderBackdrop}
      handleComponent={null}>
      {_ => (
        <BottomSheetView>
          <View
            style={tw`flex flex-row items-center justify-between py-6 px-8 `}>
            <Icon source={ChangesIcon} size={24} color="black" />
            <OrbidiText
              text={t('socialMediaConnectScreen.bottomSheet.title')}
              style={tw`text-5 font-geistMedium text-textPrimary leading-8`}
            />
            <CloseIcon
              fill={tw.color('black')}
              width={24}
              height={24}
              onPress={handleCloseBottomSheet}
            />
          </View>
          <Divider />
          <View style={tw`px-6 pt-4 pb-9`}>
            <OrbidiText
              style={tw`text-textSoft px-1 text-3.5 leading-5 mb-6.5 text-justify`}>
              {t('socialMediaConnectScreen.bottomSheet.description', {
                socialMediaName: socialMediaName,
              })}
            </OrbidiText>
            <PrimaryButton
              text={t('socialMediaConnectScreen.bottomSheet.confirm')}
              onPress={onConfirm}
              containerStyle={tw`mb-3`}
              type={ButtonType.DANGER}
              disabled={loading}
              loading={loading}
            />
            <PrimaryButton
              text={t('socialMediaConnectScreen.bottomSheet.cancel')}
              isSecondary={true}
              onPress={handleCloseBottomSheet}
            />
          </View>
        </BottomSheetView>
      )}
    </BottomSheetModal>
  );
};
