import {View} from 'react-native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';
import {useProposalsStore} from '../../stores/proposalStore.tsx';
import OrbidiText from '@app/common/components/OrbidiText';
import {Icon} from 'react-native-paper';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import {useProposalInteraction} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/ProposalInteractionContext.tsx';
import {
  ProposalEntity,
  ProposalType,
} from '@app/features/proposals/domain/entities/Proposal.ts';

const getFooterContent = (
  proposal?: ProposalEntity,
  proposalType?: ProposalType,
) => {
  const {t} = useTranslation();
  if (proposalType === ProposalType.INFO) {
    return {
      title: t(`proposals.cardStackFooter.external_url.title`),
      body: ProposalUtils.getMainText(proposal?.attachments || [], 'info'),
    };
  }
  const attachment = ProposalUtils.getProposalArticleAttachment(
    proposal?.attachments,
  );
  if (attachment) {
    const attachmentType = attachment?.type as 'pdf' | 'external_url';
    return {
      title: t(`proposals.cardStackFooter.${attachmentType}.title`),
      body: t(`proposals.cardStackFooter.${attachmentType}.description`),
    };
  }
  return null;
};

const InformationFooter = () => {
  const {proposals} = useProposalsStore();
  const {topProposalIndex} = useProposalInteraction();

  const currentProposal = proposals?.[topProposalIndex];
  const footerContent = getFooterContent(
    currentProposal,
    currentProposal?.type,
  );

  if (!currentProposal || !footerContent) {
    return null;
  }

  return (
    <View
      style={tw`mt-2 flex flex-row items-start gap-4 px-3 py-4 bg-tagNeutralBg border-2 border-tagNeutralBorder rounded-xl`}>
      <View style={tw`mt-1`}>
        <Icon
          size={20}
          source={'information'}
          color={tw.color('tagNeutralIcon')}
        />
      </View>
      <View style={tw`flex flex-1`}>
        <OrbidiText
          text={footerContent.title}
          style={tw`text-tagNeutralText text-base font-geistMedium`}
        />
        <OrbidiText
          text={footerContent.body}
          style={tw`text-tagNeutralText text-base`}
        />
      </View>
    </View>
  );
};

export default InformationFooter;
