import {Image, View} from 'react-native';
import React from 'react';
import {Trans, useTranslation} from 'react-i18next';
import {Text} from 'react-native';

import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useNavigation, useRoute} from '@react-navigation/native';
import tw from 'styles';
import EllipseIcon from '@app/common/components/icons/EllipseIcon';

const WebChangesScreen = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const {hasAccess} = route.params as {hasAccess: boolean};

  const handleFinish = () => {
    navigation.goBack();
  };

  return (
    <View style={tw`flex-1 bg-white p-5`}>
      <View style={tw`flex-1 items-center justify-center`}>
        <View style={tw`items-center justify-center`}>
          <View style={tw`relative items-center justify-center`}>
            <View style={tw`absolute pt-7`}>
              <EllipseIcon />
            </View>
            <Image
              source={require('assets/icons/MailBoxIcon.png')}
              style={tw`w-61 h-60`}
            />
          </View>
        </View>
        <View style={tw`mx-9 mt-12`}>
          <OrbidiText
            text={t(
              hasAccess
                ? 'webChanges.requestSuccess.title'
                : 'webChanges.requestInfo.title',
            )}
            style={tw`text-2xl font-bold mb-4 text-center`}
          />
          <OrbidiText style={tw`text-base text-center mb-2 text-textSoft`}>
            <Trans
              i18nKey={
                hasAccess
                  ? 'webChanges.requestSuccess.description'
                  : 'webChanges.requestInfo.description'
              }
              components={{bold: <Text style={tw`font-bold`} />}}
            />
          </OrbidiText>
        </View>
      </View>
      <View style={tw`py-5`}>
        <PrimaryButton
          text={t('webChanges.requestSuccess.finishButton')}
          onPress={handleFinish}
        />
      </View>
    </View>
  );
};

export default WebChangesScreen;
