import React, {useState} from 'react';
import {View} from 'react-native';
import {TextInput} from 'react-native-paper';
import tw from 'styles';
import {useAuthStore} from '../../../stores/authStore';
import {useTranslation} from 'react-i18next';
import OrbidiText from '@app/common/components/OrbidiText';

const EmailTextInput = () => {
  const {t} = useTranslation();
  const [isFocused, setIsFocused] = useState(false);

  const {setEmail} = useAuthStore();

  function handleInputChange(email: string) {
    setEmail(email.trim().toLowerCase());
  }

  let inputBorder = 'textInputBorder border-2';

  if (isFocused) {
    inputBorder = 'bgInteractive shadow shadow-bgInteractive';
  }

  return (
    <View>
      <OrbidiText
        text={t('auth.input.emailLabel')}
        style={tw`text-textPrimary font-bold`}
      />

      <View
        style={tw`flex-row items-center bg-textInputBackground mt-8px border-2 border-${inputBorder} rounded-6px`}>
        <TextInput
          returnKeyType="next"
          mode="outlined"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={t('auth.input.emailPlaceholder')}
          style={tw`flex-1 bg-transparent border-transparent`}
          outlineColor="transparent"
          theme={{roundness: 6}}
          outlineStyle={{borderWidth: 0}}
          keyboardType="email-address"
          dense={true}
          onChangeText={handleInputChange}
          autoCapitalize="none"
        />
      </View>
    </View>
  );
};

export default EmailTextInput;
