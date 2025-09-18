import React, {useState} from 'react';
import {View} from 'react-native';
import {IconButton, TextInput} from 'react-native-paper';
import tw from 'styles';
import {useAuthStore} from '../../../stores/authStore';
import {useTranslation} from 'react-i18next';
import OrbidiText from '@app/common/components/OrbidiText';
import {TEST_IDS} from '@app/common/constants/testIds';

const PasswordTextInput = () => {
  const {t} = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const {setPassword} = useAuthStore();

  function handleInputChange(password: string) {
    setPassword(password);
  }

  let inputBorder = 'textInputBorder border-2';

  if (isFocused) {
    inputBorder = 'bgInteractive shadow shadow-bgInteractive';
  }

  return (
    <View>
      <OrbidiText
        text={t('auth.input.passwordLabel')}
        style={tw`text-textPrimary font-geistMedium`}
      />
      <View
        style={tw`flex-row items-center bg-textInputBackground mt-8px border-2 border-${inputBorder} rounded-6px`}>
        <TextInput
          testID={TEST_IDS.LOGIN_PASSWORD_INPUT}
          mode="outlined"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={t('auth.input.passwordPlaceholder')}
          style={tw`flex-1 bg-transparent border-transparent`}
          outlineColor="transparent"
          theme={{roundness: 6}}
          outlineStyle={{borderWidth: 0}}
          secureTextEntry={!showPassword}
          textContentType="password"
          dense={true}
          onChangeText={handleInputChange}
          autoCapitalize="none"
        />
        <IconButton
          testID={TEST_IDS.LOGIN_PASSWORD_TOGGLE}
          icon={showPassword ? 'eye-off' : 'eye'}
          size={20}
          onPress={() => setShowPassword(!showPassword)}
        />
      </View>
    </View>
  );
};

export default PasswordTextInput;
