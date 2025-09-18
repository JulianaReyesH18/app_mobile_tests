import React from 'react';
import OrbidiText from '@app/common/components/OrbidiText';
import ProposalActionButton from '@app/common/components/ProposalActionButton';
import EmptyStateDots from '@app/common/components/icons/EmptyStateDots';
import Inbox from '@app/common/components/icons/Inbox';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {StackNavigation} from '@app/common/navigation/types';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Button, IconButton} from 'react-native-paper';
import {Shadow} from 'react-native-shadow-2';
import tw from 'styles';
import ClockIcon from '@app/common/components/icons/ClockIcon';
import {TEST_IDS} from '@app/common/constants/testIds';

const emptyCardHeight = (widthWithPadding * 400) / 345;

export default function EmptyProposalCardStack() {
  const {t} = useTranslation();
  const {navigate} = useNavigation<StackNavigation>();

  const date = new Date();
  const formattedDatePublish = DateTimeUtils.formatDateTime(date, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <>
      <View
        testID={TEST_IDS.EMPTY_PROPOSALS_STATE}
        style={tw`w-${widthWithPadding}px mx-auto flex items-center gap-4`}>
        <Shadow
          distance={2}
          startColor={'#03071213'}
          offset={[0, 0]}
          containerStyle={tw`w-full`}
          stretch>
          <View
            style={tw`h-${emptyCardHeight}px w-full px-12 items-center gap-4 justify-center rounded-md border border-tagNeutralBorder bg-white`}>
            <View style={tw`w-41 h-27 mb-4`}>
              <EmptyStateDots />
              <View
                style={[
                  tw`mx-auto`,
                  {
                    transform: [{translateY: -20}],
                  },
                ]}>
                <Inbox />
              </View>
            </View>
            <OrbidiText
              text={t('proposals.list.emptyTitle')}
              style={tw`text-[18px] text-center text-black font-geistSemiBold`}
            />
            <OrbidiText
              text={t('proposals.list.emptyDescription')}
              style={tw`text-center text-tagNeutralText`}
            />
          </View>
        </Shadow>
        <View style={tw`w-full flex-col justify-center gap-2 opacity-20`}>
          <ProposalActionButton
            testID={TEST_IDS.PROPOSAL_EMPTY_SCHEDULE_BUTTON}
            onClick={() => navigate(ScreenRouteConstants.SelectDateTimeScreen)}
            actionTitle={t('proposals.actions.postTimeTitle')}
            actionDescription={formattedDatePublish}
            startIcon={<ClockIcon width={16} height={16} />}
            height={44}
            iconSize={16}
            disabled
          />
        </View>
      </View>
      <View
        style={[
          tw`flex-row justify-center items-center absolute bottom-6 w-full gap-2 opacity-20`,
        ]}>
        <IconButton
          icon="pencil-outline"
          size={20}
          style={tw`bg-white flex rounded-3xl w-15 border-lightGrayBorderColor m-0 h-12`}
          mode="outlined"
        />
        <Shadow distance={2} startColor={'#03071214'} offset={[1.5, 1.5]}>
          <Button
            icon={'clock-time-three-outline'}
            mode="contained"
            style={[tw`rounded-3xl font-medium bg-darkBackground h-11`]}
            labelStyle={tw`text-base`}>
            <OrbidiText
              text={t('proposals.scheduleButton')}
              style={tw`text-white font-geistMedium`}
            />
          </Button>
        </Shadow>
      </View>
    </>
  );
}
