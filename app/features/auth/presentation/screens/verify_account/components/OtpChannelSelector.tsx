import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {
  VerificationCodeChannel,
  VerificationCodeType,
} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import useOtp from '@app/features/auth/presentation/hooks/useOtp';
import {OtpChannelOption} from '@app/features/auth/presentation/screens/verify_account/components/OtpChannelOption';
import {useResetPasswordStore} from '@app/features/auth/presentation/stores/resetPasswordStore';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Divider, IconButton} from 'react-native-paper';
import tw from 'styles';

interface OtpChannelSelectorProps {
  bottomSheetModalRef: React.RefObject<BottomSheetModal>;
  phoneNumber?: string;
  countryCode?: string;
  codeType: VerificationCodeType;
  onCodeSent?: () => void;
}

export default function OtpChannelSelector({
  bottomSheetModalRef,
  phoneNumber,
  countryCode,
  codeType,
  onCodeSent,
}: Readonly<OtpChannelSelectorProps>) {
  const {t} = useTranslation();
  const {requestOtpWithPhoneMutation} = useOtp();
  const {startRequestNewCodeTimer, setOtpChannel, otpChannel} =
    useResetPasswordStore();

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={2}
        opacity={0.1}
      />
    ),
    [],
  );

  const handleRequestOtp = () => {
    const isPhoneChannel =
      otpChannel === VerificationCodeChannel.SMS ||
      otpChannel === VerificationCodeChannel.WHATSAPP;

    if (isPhoneChannel && phoneNumber) {
      requestOtpWithPhoneMutation.mutate(
        {
          channel: otpChannel,
          codeType,
          phoneNumber: `${countryCode}${phoneNumber}`,
        },
        {onSuccess: onCodeSent},
      );
      handleDismiss();
      startRequestNewCodeTimer();
    }
  };

  const handleDismiss = () => {
    bottomSheetModalRef.current?.dismiss();
  };

  const handleSelectChannel = (channel: VerificationCodeChannel) => {
    setOtpChannel(channel);
  };

  const phoneNumeberWithSpaces = phoneNumber
    ? phoneNumber.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')
    : '';

  const toLabel = `${countryCode} ${phoneNumeberWithSpaces}`;

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={0}
      enableDynamicSizing
      enableDismissOnClose={true}
      backdropComponent={renderBackdrop}
      handleComponent={null}>
      {() => (
        <BottomSheetView style={tw`rounded-t-2`}>
          <View
            style={tw`flex flex-row items-center justify-between py-6 px-8`}>
            <OrbidiText
              text={`${t('auth.otpCode.sendCodeModal.title')}`}
              style={tw`text-5 font-geistMedium leading-8 text-titlePrimary`}
            />
            <IconButton
              icon="close"
              onPress={() => handleDismiss()}
              style={tw`mr-0 h-5 w-5`}
            />
          </View>
          <Divider />
          <View style={tw`px-6 pb-6 pt-4`}>
            <OrbidiText
              text={t('auth.otpCode.sendCodeModal.message')}
              style={tw`text-textSoft px-1`}
            />
            <View style={tw`mt-3 mb-8`}>
              <OtpChannelOption
                checked={otpChannel === VerificationCodeChannel.SMS}
                onPress={handleSelectChannel}
                toLabel={toLabel}
                value={VerificationCodeChannel.SMS}
              />
              <OtpChannelOption
                checked={otpChannel === VerificationCodeChannel.WHATSAPP}
                onPress={handleSelectChannel}
                toLabel={toLabel}
                value={VerificationCodeChannel.WHATSAPP}
              />
            </View>

            <PrimaryButton
              text={t(`auth.otpCode.send`)}
              onPress={handleRequestOtp}
            />
          </View>
        </BottomSheetView>
      )}
    </BottomSheetModal>
  );
}
