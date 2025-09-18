import {useNavigation} from '@react-navigation/native';
import {TouchableOpacity, View} from 'react-native';
import {IconButton} from 'react-native-paper';
import tw from 'styles';

import OrbidiIsotype from '@app/common/components/OrbidiIsotype';
import OrbidiText from '@app/common/components/OrbidiText';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import {useTranslation} from 'react-i18next';
import {useProposalsStore} from '../stores/proposalStore';

const MainProposalsHeader = () => {
  const {navigate} = useNavigation<StackNavigation>();
  const {t} = useTranslation();
  const {proposals} = useProposalsStore();

  return (
    <View style={tw`flex-row items-center justify-between px-3 mt-2`}>
      <TouchableOpacity
        onPress={() => navigate(ScreenRouteConstants.HomeScreen)}>
        <IconButton icon="arrow-left" size={20} />
      </TouchableOpacity>
      <OrbidiText
        text={`${t('proposals.title')} (${proposals?.length})`}
        style={tw`font-bold text-base text-gray text-titlePrimary font-geistMedium`}
      />
      <OrbidiIsotype width={28} height={28} />
    </View>
  );
};

export default MainProposalsHeader;
