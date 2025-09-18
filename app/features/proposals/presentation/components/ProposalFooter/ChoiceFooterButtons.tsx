import ChangesIcon from '@app/common/components/icons/ChangesIcon.tsx';
import ClockIcon from '@app/common/components/icons/ClockIcon.tsx';
import ProposalActionButton from '@app/common/components/ProposalActionButton.tsx';
import DateTimeUtils from '@app/common/utils/DateTimeUtils.ts';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import tw from 'styles';
import {ProposalEntity} from '../../../domain/entities/Proposal.ts';
import {TEST_IDS} from '@app/common/constants/testIds';

interface ChoiceFooterButtonsProps {
  onFeedbackHistoryPress: () => void;
  onPublishDatePress: () => void;
  proposal: ProposalEntity;
}

const ChoiceFooterButtons = ({
  onFeedbackHistoryPress,
  onPublishDatePress,
  proposal,
}: ChoiceFooterButtonsProps) => {
  const {t} = useTranslation();

  const dateString = proposal?.release_date
    ? proposal?.release_date
    : proposal?.delivery_date;

  const formattedDatePublish = DateTimeUtils.formatDateProposal({
    date: dateString || '',
    order: 'HDM',
    t,
  });

  const hasFeedback = proposal.has_feedback;

  return (
    <View style={tw`flex flex-row gap-5 items-center justify-center`}>
      <ProposalActionButton
        testID={TEST_IDS.PROPOSAL_SCHEDULE_BUTTON}
        onClick={onPublishDatePress}
        actionTitle={
          hasFeedback ? undefined : t('proposals.actions.postTimeTitle')
        }
        actionDescription={formattedDatePublish}
        height={44}
        iconSize={24}
        startIcon={<ClockIcon />}
        fullWidth={!hasFeedback}
      />
      {hasFeedback && (
        <ProposalActionButton
          testID={TEST_IDS.PROPOSAL_HISTORY_BUTTON}
          onClick={onFeedbackHistoryPress}
          actionDescription={t('proposals.historyButton')}
          height={44}
          iconSize={22}
          showTrailingIcon={false}
          startIcon={<ChangesIcon width={22} height={22} />}
          fullWidth={false}
        />
      )}
    </View>
  );
};

export default ChoiceFooterButtons;
