import {Image, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import tw from 'styles';

import AccountLogo from '@app/common/components/AccountLogo/AccountLogo';
import OrbidiText from '@app/common/components/OrbidiText';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';

export default function DigitalIdentityCard() {
  const {t} = useTranslation();
  const navigation = useNavigation<StackNavigation>();

  const {selectedAccount} = useSelectedAccount();

  const businessName = selectedAccount?.businessName;

  const handleEditPress = () => {
    navigation.navigate(ScreenRouteConstants.BriefScreen);
  };

  return (
    <TouchableOpacity
      onPress={handleEditPress}
      style={tw`flex-1 aspect-174/284 rounded-10`}>
      <LinearGradient
        colors={['#E6EAEC', '#C3E0FF']}
        locations={[0.53, 1]}
        style={tw`flex-1 rounded-10`}>
        <View style={tw`flex-1 pt-8 px-4 pb-4`}>
          <AccountLogo size={70} />
          <OrbidiText
            text={t('digitalAssets.digitalIdentity.title')}
            style={tw`mt-4 mb-2 text-3 h-3 leading-3`}
          />
          <OrbidiText
            text={businessName}
            style={tw`text-4.5 h-6 leading-6 font-geistSemiBold flex-1`}
            numberOfLines={2}
          />
          <TouchableOpacity
            onPress={handleEditPress}
            style={tw`flex-row items-center gap-2 bg-white/60 ml-auto py-1 pr-1 pl-3.5 rounded-full`}>
            <OrbidiText
              text={t('digitalAssets.digitalIdentity.edit')}
              style={tw`text-3.25`}
            />
            <View
              style={tw`w-8 h-8 rounded-full bg-black items-center justify-center`}>
              <Image
                source={require('assets/icons/right-up-arrow.png')}
                style={tw`w-2 h-2`}
              />
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}
