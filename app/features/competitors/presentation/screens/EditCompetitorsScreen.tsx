import CloseIcon from '@app/common/components/icons/CloseIcon';
import StarsGroup from '@app/common/components/icons/StarsGroup';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import SafePressable from '@app/common/components/SafePressable';
import {EDIT_COMPETITORS_INTENTION_FORM_URL} from '@app/common/constants/appConstants';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {CompetitorsStackNavigation} from '@app/common/navigation/competitors_stack_navigator/types';
import {StackNavigation} from '@app/common/navigation/types';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {SafeAreaView, View} from 'react-native';
import tw from 'styles';

export default function EditCompetitorsScreen() {
  const {selectedAccount} = useAccountStore();
  const {trackEvent} = useEventTrack();
  const {t} = useTranslation();
  const {goBack, navigate} = useNavigation<
    CompetitorsStackNavigation & StackNavigation
  >();

  const handleOpenWebView = () => {
    const hasKdProduct = selectedAccount?.hasKdProduct;
    const hasSubscription = selectedAccount?.hasActiveSub;
    const isKdOnlyUser = hasKdProduct && !hasSubscription;
    const accountUuid = selectedAccount?.uuid;
    const accountName = selectedAccount?.businessName;

    trackEvent('competitors.editCompetitorsButtonClicked', {
      is_kd_only_user: isKdOnlyUser,
      account_uuid: accountUuid,
      account_name: accountName,
    });

    navigate(ScreenRouteConstants.WebViewScreen, {
      uri: EDIT_COMPETITORS_INTENTION_FORM_URL,
    });
  };

  const handleClose = () => {
    console.log('Close');
    goBack();
  };

  return (
    <SafeAreaView style={tw`flex flex-1 px-6 pt-4.5 pb-10 relative`}>
      <SafePressable
        onPress={handleClose}
        style={tw`justify-center items-center mr-auto`}>
        <CloseIcon fill={tw.color('black')} width={24} height={24} />
      </SafePressable>
      <View
        style={tw`flex flex-1 items-center justify-center mb-4 gap-4 px-14.25`}>
        <StarsGroup />
        <OrbidiText
          style={tw`text-6 text-center leading-8 font-geistMedium`}
          text={t('competitors.editCompetitors.beTheFirst')}
        />
        <OrbidiText
          style={tw`text-3.5 leading-5 text-textSoft text-center`}
          text={t('competitors.editCompetitors.workingHard')}
        />
      </View>
      <PrimaryButton
        containerStyle={tw`mt-auto h-14 ios:mx-4 ios:mb-4`}
        buttonStyle={tw`h-14`}
        onPress={handleOpenWebView}
        text={t('competitors.editCompetitors.notifyWhenAvailable')}
      />
    </SafeAreaView>
  );
}
