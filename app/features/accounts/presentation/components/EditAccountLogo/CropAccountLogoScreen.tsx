import {View, Pressable} from 'react-native';
import React, {useRef} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import tw from 'styles';
import AppBar from '@app/common/components/AppBar';
import {ActivityIndicator} from 'react-native-paper';
import {useTranslation} from 'react-i18next';
import OrbidiText from '@app/common/components/OrbidiText';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {CropView} from 'react-native-image-crop-tools';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import UseAccountManagement from '@app/features/accounts/presentation/hooks/useAccountManagement';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import useCropImage, {Response} from '../../hooks/useCropImage';
import {useQueryClient} from '@tanstack/react-query';
import useMyData from '@app/features/users/presentation/hooks/useMyData';
import {DataSuccess} from '@app/common/resources/DataState';

const CropAccountLogoScreen = () => {
  const {t} = useTranslation();
  const {
    selectedAccountLogo,
    selectedAccountUuid,
    setLoadSelectedAccountLogo,
    clearSelectAccountLogo,
  } = useAccountStore();
  const cropViewRef = useRef<CropView>();
  const navigation = useNavigation<StackNavigation>();

  const {updateAccountLogoMutation} = UseAccountManagement();
  const {isPending} = updateAccountLogoMutation;
  const logoUri = selectedAccountLogo;
  const queryClient = useQueryClient();
  const {showAlert} = userGlobalAlertStore();

  const handleFinishButtonPress = () => {
    cropViewRef.current?.saveImage(true, 100);
  };

  const handleCloseIconPress = () => {
    setLoadSelectedAccountLogo(false);
  };

  const handleSuccess = () => {
    showAlert({
      message: t('account.editLogo.notifications.uploadLogoSuccess'),
      type: 'success',
    });
    clearSelectAccountLogo();
    setLoadSelectedAccountLogo(false);
    queryClient.invalidateQueries({queryKey: useMyData.getQueryKey()});
    navigation.reset({
      index: 0,
      routes: [{name: ScreenRouteConstants.AppTabNavigation}],
    });
  };

  const handleUploadLogo = (encodedImage: string, imageExtension: string) => {
    updateAccountLogoMutation.mutate(
      {
        image: encodedImage || '',
        accountId: selectedAccountUuid || '',
        fileExtension: imageExtension || '',
      },
      {
        onSuccess: data => {
          if (data instanceof DataSuccess) {
            handleSuccess();
            return;
          }
          showAlert({
            message: t('account.editLogo.notifications.uploadLogoError'),
            type: 'error',
          });
        },
      },
    );
  };

  const {handleOnCropImage} = useCropImage({
    handleUploadLogo,
  });

  return (
    <SafeAreaView style={tw`flex-1 items-center justify-between bg-black`}>
      <AppBar
        title={t('account.editLogo.cropLogoTitle')}
        showOrbidiIsotype={false}
        leadingIcon="close"
        elevation={0}
        theme="dark"
        onGoBack={handleCloseIconPress}
      />
      <CropView
        sourceUrl={logoUri!}
        style={tw`w-full h-120`}
        ref={cropViewRef as any}
        onImageCrop={res => handleOnCropImage(res as Response)}
        keepAspectRatio={true}
        aspectRatio={{width: 1, height: 1}}
      />

      <View style={tw`w-full`}>
        {isPending ? (
          <ActivityIndicator
            style={tw`mx-6 px-10 mb-10 justify-center items-center`}
          />
        ) : (
          <Pressable
            style={tw`mx-6 px-10 mb-10 justify-center items-center`}
            onPress={handleFinishButtonPress}>
            <OrbidiText
              text={t('account.editLogo.finishEditLogoButton')}
              style={tw`text-base text-white font-geistMedium`}
            />
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
};

export default CropAccountLogoScreen;
