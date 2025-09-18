import OrbidiText from '@app/common/components/OrbidiText';
import {VerificationCodeChannel} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import {RadioButton} from 'react-native-paper';
import tw from 'styles';

interface OtpChannelOptionProps {
  value: VerificationCodeChannel;
  toLabel?: string;
  checked: boolean;
  onPress: (value: VerificationCodeChannel) => void;
}

export function OtpChannelOption({
  checked,
  toLabel,
  onPress,
  value,
}: OtpChannelOptionProps) {
  const {t} = useTranslation();
  const otpChannelLabel = t(`auth.otpCode.channel.${value}`);

  return (
    <TouchableOpacity
      style={[tw`flex flex-row items-start gap-2`]}
      onPress={() => onPress(value)}>
      <RadioButton.Android
        value={value}
        status={checked ? 'checked' : 'unchecked'}
        color={tw.color(`bgInteractive`)}
        uncheckedColor={tw.color(`unselectedDot`)}
        background={{
          borderLess: true,
          radius: 0,
          type: 'RippleAndroid',
        }}
        onPress={() => onPress(value)}
      />
      <View style={tw`flex-1 flex pt-2 gap-0.5`}>
        <OrbidiText
          text={otpChannelLabel}
          style={tw`text-textPrimary font-geistMedium text-3.5 leading-5`}
        />
        {toLabel && (
          <OrbidiText
            text={toLabel}
            style={tw`text-tagNeutralText text-3.5 leading-5`}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}
