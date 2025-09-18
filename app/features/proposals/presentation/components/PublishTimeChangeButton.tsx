import ClockIcon from '@app/common/components/icons/ClockIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import ProposalActionButton from '@app/common/components/ProposalActionButton';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';
import {useEventTrack} from '@app/common/hooks/useEventTrack';
import {StackNavigation} from '@app/common/navigation/types';
import EventUtils from '@app/common/utils/EventUtils';
import {useNavigation} from '@react-navigation/native';
import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {TEST_IDS} from '@app/common/constants/testIds';

interface PublishTimeChangeButtonProps {
  currentProposal: ProposalEntity;
}

export default function PublishTimeChangeButton({
  currentProposal,
}: Readonly<PublishTimeChangeButtonProps>) {
  const {navigate} = useNavigation<StackNavigation>();
  const {trackEvent} = useEventTrack();

  const handlePublicationTimePress = () => {
    const eventProperties = EventUtils.buildEventProperties(currentProposal);
    trackEvent('proposals.publicationTimeButtonClicked', eventProperties);
    navigate(ScreenRouteConstants.SelectDateTimeScreen);
  };

  const dateString = currentProposal?.release_date
    ? currentProposal?.release_date
    : currentProposal?.delivery_date;

  const date = new Date(dateString);

  const formattedDatePublish = ProposalUtils.formatProposalPublishDate(date);

  return (
    <ProposalActionButton
      testID={TEST_IDS.PROPOSAL_PUBLISH_TIME_BUTTON}
      onClick={handlePublicationTimePress}
      child={
        <View style={tw`flex-1 flex-row gap-1 items-center justify-center`}>
          <ClockIcon />
          <OrbidiText
            text={formattedDatePublish}
            style={tw`font-geistMedium`}
          />
        </View>
      }
    />
  );
}
