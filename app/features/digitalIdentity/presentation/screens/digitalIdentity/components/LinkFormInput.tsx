import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import {t} from 'i18next';
import {Linking, Pressable, View} from 'react-native';
import tw from 'styles';
import ExternalLinkIcon from '@app/common/components/icons/ExternalLinkIcon';
import {isValidUrl} from '@app/common/utils/URLUtils';

const LinkFormInput = ({
  label,
  value,
  onPress,
}: {
  label: string | undefined;
  value: string[] | null;
  onPress?: () => void;
}) => {
  const validUrls = value?.filter(url => isValidUrl(url)) ?? [];

  const hasValidUrls = validUrls && validUrls.length > 0;

  if (!hasValidUrls) {
    return null;
  }

  const handleLinkPress = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={tw`mb-7`}>
      <OrbidiText
        text={label}
        style={tw`text-3.5 font-geistMedium leading-5 mb-1`}
        onPressIn={onPress}
      />
      {validUrls ? (
        validUrls.map(link => (
          <Pressable
            onPress={() => handleLinkPress(link)}
            key={link}
            style={tw`flex-row`}>
            <OrbidiText
              text={t('digitalIdentity.linkToGoogleDrive')}
              style={{
                textDecorationLine: 'underline',
                textDecorationStyle: 'solid',
                color: tw.color('primaryBase'),
              }}
            />
            <ExternalLinkIcon style={tw`ml-1`} />
          </Pressable>
        ))
      ) : (
        <OrbidiText
          text={t('digitalIdentity.noLinks')}
          style={tw`text-textSub`}
        />
      )}
    </View>
  );
};

export default LinkFormInput;
