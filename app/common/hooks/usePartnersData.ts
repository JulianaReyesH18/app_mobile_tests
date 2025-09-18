import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {partnerDetailsMap} from './usePartners';
import {PartnerName} from '@app/features/accounts/domain/entities/Account';

export function usePartnersData() {
  const {selectedAccount} = useSelectedAccount();
  const partnerName = selectedAccount?.source as PartnerName | undefined;
  const hasPartner = !!partnerName;
  const partnerSelected = partnerName ? partnerDetailsMap[partnerName] : null;

  return {
    partnerName,
    hasPartner,
    bannerLogo: partnerSelected?.bannerLogo ?? null,
    bannerLogoOverlay: partnerSelected?.bannerLogoOverlay ?? null,
    bannerBackgroundColor: partnerSelected?.backgroundColor ?? 'bg-transparent',
  };
}
