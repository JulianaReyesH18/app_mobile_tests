import {View} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {useTranslation} from 'react-i18next';
import {Shadow} from 'react-native-shadow-2';
import EmptyStateDots from '@app/common/components/icons/EmptyStateDots';
import Inbox from '@app/common/components/icons/Inbox';
import {widthWithPadding} from '@app/common/constants/deviceConstants';

const ProposalsListEmptyState = () => {
  const {t} = useTranslation();

  return (
    <Shadow
      distance={0}
      startColor={'#03071213'}
      offset={[0.8, 0]}
      containerStyle={tw`w-${widthWithPadding}px mx-auto mt-3 mb-2`}
      stretch>
      <View
        style={tw`flex flex-row py-4 w-full px-4 items-center gap-4 justify-center rounded-md border border-tagNeutralBorder bg-textInputBackground`}>
        <View style={tw`w-20 h-13 mb-4`}>
          <EmptyStateDots height={52} width={80} />
          <View
            style={[
              tw`mx-auto`,
              {
                transform: [{translateY: -20}],
              },
            ]}>
            <Inbox height={30} width={30} />
          </View>
        </View>
        <View style={tw`flex-1`}>
          <OrbidiText
            text={t('proposals.home.emptyTitle')}
            style={tw`text-left text-black font-geistSemiBold`}
          />
          <OrbidiText
            text={t('proposals.home.emptyDescription')}
            style={tw`text-xs text-left text-tagNeutralText`}
          />
        </View>
      </View>
    </Shadow>
  );
};

export default ProposalsListEmptyState;
