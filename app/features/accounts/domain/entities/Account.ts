export enum PartnerName {
  partnerParlem = 'partner_parlem',
}

export interface AccountEntity {
  uuid: string;
  businessName: string;
  logoUrl: string;
  lang: string;
  websiteUrl: string;
  hasKdProduct: boolean;
  hasActiveSub: boolean;
  hasBriefCompleted: boolean;
  businessCid: string | null;
  universalId: string | null;
  source: PartnerName;
}
