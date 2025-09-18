import {View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import tw from 'styles';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';
import OrbidiText from '@app/common/components/OrbidiText';
import UploadIcon from '@app/common/components/icons/UploadIcon';
import {useTranslation} from 'react-i18next';
import {useDebounce} from '@app/common/hooks/useDebounce';
import FileUtils, {
  Allowed_Image_Extensions,
  Maximum_Image_Size,
} from '@app/common/utils/FileUtils';

const UploadLogoBox = () => {
  const {debounce} = useDebounce();
  const {t} = useTranslation();
  const {selectedAccountLogo, setSelectedAcountLogo} = useAccountStore();
  const uploadIconColor = tw.color('textSub');

  const handleBoxPress = async () => {
    const response = await FileUtils.openMediaPicker({
      mediaType: 'photo',
      includeBase64: true,
    });
    if (!response) return;

    const isAllowedExtension = FileUtils.verifyFileExtension({
      filename: response.assets?.[0].fileName || '',
      extensions: Allowed_Image_Extensions,
    });
    const isAllowedSize =
      (response.assets?.[0].fileSize || 0) < Maximum_Image_Size;

    if (!isAllowedExtension || !isAllowedSize) {
      return;
    }

    if (!response.didCancel) {
      setSelectedAcountLogo(response.assets?.[0].uri || '');
    }
  };

  if (selectedAccountLogo) {
    return (
      <View
        style={tw`flex-row items-center justify-center w-80 h-84 grow-0.5 m-0 `}>
        <Image
          source={{uri: selectedAccountLogo}}
          style={tw`w-full h-full`}
          resizeMode="contain"
        />
        <TouchableOpacity
          onPress={() => debounce(handleBoxPress)}
          style={tw`absolute bottom-0 right-4 bottom-4 border-2 border-lightGrayBorderColor bg-transparentBlack rounded-md px-2 py-1`}>
          <OrbidiText
            text="Cambiar logo"
            style={tw`text-white text-sm font-geistMedium`}
          />
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <TouchableWithoutFeedback onPress={() => debounce(handleBoxPress)}>
      <View
        style={tw`w-80 h-84 border-2 border-dashed border-unselectedDot rounded-lg flex items-center justify-center bg-background`}>
        <UploadIcon width={56} height={56} color={uploadIconColor} />
        <OrbidiText
          text={t('account.editLogo.uploadLogoTitle')}
          style={tw`mt-4 text-lg text-titlePrimary text-2xl font-geistMedium tracking-tight`}
        />
        <OrbidiText
          text={t('account.editLogo.uploadLogoDescription')}
          style={tw`mt-8 text-center text-textSoft text-sm`}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default UploadLogoBox;
