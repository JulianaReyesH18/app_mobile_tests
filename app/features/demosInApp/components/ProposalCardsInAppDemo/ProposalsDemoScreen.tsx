import {useEffect, useRef} from 'react';
import {ScrollView, View, TouchableOpacity} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {
  DEMO_EDIT_PROPOSAL_MOCK,
  PROPOSALS_TOUR_STEPS,
} from '@app/common/constants/demoProposalContants';
import {usePlacementProposalContentContext} from '@app/features/proposals/presentation/hooks/usePlacementProposalContext';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';

import ProposalsCardStack from '@app/features/proposals/presentation/components/ProposalsCardStack';
import OrbidiText from '@app/common/components/OrbidiText';
import AppBar from '@components/AppBar';
import {ProposalRightStep} from './ProposalRightStep';
import {ProposalLeftStep} from './ProposalLeftStep';
import {ProposalUpStep} from './ProposalUpStep';
import {ProposalScheduleStep} from './ProposalScheduleStep';
import {ProposalEditStep} from './ProposalEditStep';

import SwipeCheckIcon from '@app/common/components/icons/SwipeCheckIcon';
import RefreshOrangeIcon from '@app/common/components/icons/RefreshOrangeIcon';
import PencilIcon from '@app/common/components/icons/PencilIcon';
import SwipeUpIcon from '@app/common/components/icons/SwipeUpIcon';
import {useCopilot} from '@libs/rnCopilot';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';

export default function ProposalsDemoScreen() {
  const {t} = useTranslation();
  const title = `${t('proposals.title')} (2)`;
  const {start, currentStep, visible} = useCopilot();
  const scrollViewRef = useRef<ScrollView>(null);
  const {top} = useSafeAreaInsets();
  const {
    setDemo,
    xApproveIcon,
    yApproveIcon,
    xRejectIcon,
    yRejectIcon,
    xEditIcon,
    yEditIcon,
    xSwipUpIcon,
    ySwipUpIcon,
    xCalendar,
    yCalendar,
  } = usePlacementProposalContentContext();
  const {setIsTabBarVisible} = useTabBarStore();

  const isFocused = useIsFocused();

  useEffect(() => {
    setDemo(true);
    setIsTabBarVisible(false);
    return () => {
      setDemo(false);
      setIsTabBarVisible(true);
    };
  }, [isFocused, setIsTabBarVisible]);

  const formattedDatePublish = DateTimeUtils.formatDateProposal({
    date: DEMO_EDIT_PROPOSAL_MOCK.delivery_date || '',
    order: 'DH',
    t,
  });

  return (
    <View style={tw`flex-1`}>
      <AppBar
        containerStyle={tw`mt-[${top}px]`}
        title={title}
        showOrbidiIsotype={false}
      />

      <ScrollView
        ref={scrollViewRef}
        style={tw`flex-1`}
        contentContainerStyle={tw`grow-1`}
        showsVerticalScrollIndicator={false}>
        <View
          style={tw`gap-0 bottom-10 z-99 items-center mt-12`}
          onLayout={() => start(undefined, scrollViewRef.current)}>
          <ProposalsCardStack proposals={[DEMO_EDIT_PROPOSAL_MOCK]} />
        </View>
      </ScrollView>

      {currentStep?.name === PROPOSALS_TOUR_STEPS.APPROVE && visible && (
        <ProposalRightStep>
          <View
            style={tw`absolute left-[${xApproveIcon}px] top-[${yApproveIcon}px]`}>
            <TouchableOpacity
              style={tw`border-stateSuccess border-1 border rounded-full h-17 w-17 items-center justify-center`}
              onPress={() => {}}>
              <SwipeCheckIcon width={28} height={28} />
            </TouchableOpacity>
          </View>
        </ProposalRightStep>
      )}

      {currentStep?.name === PROPOSALS_TOUR_STEPS.REQUEST_CHANGES &&
        visible && (
          <ProposalLeftStep>
            <View
              style={tw`absolute left-[${xRejectIcon}px] top-[${yRejectIcon}px]`}>
              <TouchableOpacity
                style={tw`border-orangeRefresh border-1 border rounded-full h-17 w-17 items-center justify-center`}
                onPress={() => {}}>
                <RefreshOrangeIcon />
              </TouchableOpacity>
            </View>
          </ProposalLeftStep>
        )}

      {currentStep?.name === PROPOSALS_TOUR_STEPS.SKIP && visible && (
        <ProposalUpStep>
          <View
            style={tw`absolute left-[${xSwipUpIcon}px] top-[${ySwipUpIcon}px]`}>
            <TouchableOpacity
              style={tw`border-completed-text border-1 border rounded-full h-12 w-12 items-center justify-center`}
              onPress={() => {}}>
              <SwipeUpIcon />
            </TouchableOpacity>
          </View>
        </ProposalUpStep>
      )}

      {currentStep?.name === PROPOSALS_TOUR_STEPS.SCHEDULE && visible && (
        <ProposalScheduleStep>
          <View style={tw`absolute left-[${xCalendar}px] top-[${yCalendar}px]`}>
            <TouchableOpacity
              style={tw`bg-secondaryGray rounded-2 justify-center h-10 px-10 ml-4`}
              onPress={() => {}}>
              <OrbidiText
                style={tw`text-titlePrimary font-geistSemiBold text-16px`}>
                {formattedDatePublish}
              </OrbidiText>
            </TouchableOpacity>
          </View>
        </ProposalScheduleStep>
      )}

      {currentStep?.name === PROPOSALS_TOUR_STEPS.EDIT && visible && (
        <ProposalEditStep>
          <View style={tw`absolute left-[${xEditIcon}px] top-[${yEditIcon}px]`}>
            <TouchableOpacity
              style={tw`border-completed-text border-1 border rounded-full h-12 w-12 items-center justify-center`}
              onPress={() => {}}>
              <PencilIcon />
            </TouchableOpacity>
          </View>
        </ProposalEditStep>
      )}
    </View>
  );
}
