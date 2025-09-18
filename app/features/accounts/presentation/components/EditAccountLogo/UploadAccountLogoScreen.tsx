import {View} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import tw from 'styles';
import AppBar from '@app/common/components/AppBar';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useTranslation} from 'react-i18next';
import UploadLogoBox from './UploadLogoBox';
import OrbidiText from '@app/common/components/OrbidiText';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';

const UploadAccountLogoScreen = () => {
  const {t} = useTranslation();
  const {
    selectedAccountLogo,
    setLoadSelectedAccountLogo,
    clearSelectAccountLogo,
  } = useAccountStore();
  const navigation = useNavigation<StackNavigation>();
  const handleLoadLogoButtonPress = () => {
    if (selectedAccountLogo) {
      setLoadSelectedAccountLogo(true);
    }
  };

  const handleCloseEditLogoScreen = () => {
    setLoadSelectedAccountLogo(false);
    clearSelectAccountLogo();
    navigation.goBack();
  };

  return (
    <SafeAreaView style={tw`flex-1 items-center justify-between`}>
      <AppBar
        title={t('account.editLogo.uploadLogoTitle')}
        showOrbidiIsotype={false}
        leadingIcon="close"
        backgroundColor="background"
        elevation={0}
        onGoBack={handleCloseEditLogoScreen}
      />
      <UploadLogoBox />
      <View style={tw`w-full px-6 mb-10`}>
        <PrimaryButton
          isSecondary={false}
          onPress={() => handleLoadLogoButtonPress()}
          horizontalPadding={6}
          child={
            <View style={tw`flex-row items-center justify-center`}>
              <OrbidiText
                text={t('account.editLogo.loadImageButton')}
                style={tw`text-white font-geistMedium text-base`}
              />
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default UploadAccountLogoScreen;
