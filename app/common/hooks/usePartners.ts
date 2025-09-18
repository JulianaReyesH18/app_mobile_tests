import {
  createElement,
  ReactNode,
  useEffect,
  useCallback,
  useRef,
  useState,
} from 'react';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {PartnerName} from '@app/features/accounts/domain/entities/Account';
import ParlemLogo from '@app/common/components/icons/partners/PartnerParlem';
import {usePartnerStore} from '@app/common/stores/partnerStore';
import {useTabBarStore} from '../stores/useTabBarStore';

type PartnerDetails = {
  backgroundColor: string;
  bannerLogo: ReactNode;
  bannerLogoOverlay: ReactNode;
};

export type PartnerDetailsMap = Record<PartnerName, PartnerDetails>;

export const partnerDetailsMap: PartnerDetailsMap = {
  [PartnerName.partnerParlem]: {
    backgroundColor: 'bg-parlem-background',
    bannerLogo: createElement(ParlemLogo),
    bannerLogoOverlay: createElement(ParlemLogo, {
      width: 253,
      height: 71,
    }),
  },
};

export default function usePartners() {
  const {selectedAccount} = useSelectedAccount();
  const partnerName = selectedAccount?.source as PartnerName | undefined;
  const hasPartner = !!partnerName;
  const partnerSelected = partnerName ? partnerDetailsMap[partnerName] : null;
  const {partnerOverlayVisible, setPartnerOverlayVisible} = usePartnerStore();
  const {setIsTabBarVisible} = useTabBarStore();
  const [hasShownPartner, setHasShownPartner] = useState(false);

  const hasSetOverlayRef = useRef(false);

  const handleOverlayHidden = useCallback(() => {
    setPartnerOverlayVisible(false);
    setIsTabBarVisible(true);
    hasSetOverlayRef.current = false;
  }, [setPartnerOverlayVisible]);

  useEffect(() => {
    if (!hasPartner) {
      hasSetOverlayRef.current = false;
      setPartnerOverlayVisible(false);
    }
  }, [hasPartner, setPartnerOverlayVisible]);

  useEffect(() => {
    if (!hasPartner && !hasShownPartner) {
      setHasShownPartner(true);
    }
  }, [hasPartner, hasShownPartner]);

  const onShowPartner = useCallback(
    (show: boolean) => {
      setHasShownPartner(show);
    },
    [setHasShownPartner],
  );

  return {
    partnerName,
    hasPartner,
    bannerLogo: partnerSelected?.bannerLogo ?? null,
    bannerLogoOverlay: partnerSelected?.bannerLogoOverlay ?? null,
    bannerBackgroundColor: partnerSelected?.backgroundColor ?? 'bg-transparent',
    partnerOverlayVisible,
    hasShownPartner,
    setPartnerOverlayVisible,
    onOverlayHidden: handleOverlayHidden,
    onShowPartner,
    setHasShownPartner,
  };
}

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
