import {UserEntity} from '../../domain/entities/User';
import {PartnerName} from '@app/features/accounts/domain/entities/Account';

export interface ApiUser {
  id: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  accounts: ApiAccount[];
}

export interface ApiAccount {
  uuid: string;
  business_name: string;
  logo_url: string;
  lang: string;
  website_url: string;
  has_kd_product: boolean;
  has_active_sub: boolean;
  business_cid: string | null;
  universal_id: string | null;
  has_brief_completed: boolean;
  source: PartnerName;
}

// Converts JSON strings to/from your types
export class Convert {
  public static toAPIUserModel(json: string): ApiUser {
    return JSON.parse(json);
  }

  public static userEntityToJson(value: ApiUser): string {
    return JSON.stringify(value);
  }

  public static toEntity(value: ApiUser): UserEntity {
    return {
      id: value.id,
      username: value.username,
      email: value.email,
      firstName: value.first_name,
      lastName: value.last_name,
      accounts: value.accounts.map(account => ({
        uuid: account.uuid,
        businessName: account.business_name,
        logoUrl: account.logo_url,
        lang: account.lang,
        websiteUrl: account.website_url,
        hasActiveSub: account.has_active_sub,
        hasKdProduct: account.has_kd_product,
        businessCid: account.business_cid,
        universalId: account.universal_id,
        hasBriefCompleted: account.has_brief_completed,
        source: account.source,
      })),
      getFullName: () => `${value.first_name} ${value.last_name}`,
    };
  }
}
