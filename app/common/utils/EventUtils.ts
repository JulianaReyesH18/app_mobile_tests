import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';

class EventUtils {
  static buildEventProperties(proposal?: ProposalEntity) {
    if (!proposal) {
      return;
    }

    return {
      proposal_mode: proposal?.mode,
      proposal_platform: proposal?.platform,
      proposal_uuuid: proposal?.uuid,
    };
  }
}

export default EventUtils;
