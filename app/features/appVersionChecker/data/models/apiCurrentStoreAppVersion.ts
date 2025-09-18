import {CurrentStoreAppVersionEntity} from '../../domain/entities/currentStoreAppVersion';

export interface ApiCurrentStoreAppVersion {
  store: string;
  minRequiredVersion: number;
  storeVersion: ApiStoreVersion;
}

export interface ApiStoreVersion {
  versionString: string;
  buildNumber: number;
}

// Converts JSON strings to/from your types
export class Convert {
  public static toMobileAppVersion(json: string): ApiCurrentStoreAppVersion[] {
    return JSON.parse(json);
  }

  public static mobileAppVersionToJson(
    value: ApiCurrentStoreAppVersion[],
  ): string {
    return JSON.stringify(value);
  }

  public static toEntity(
    value: ApiCurrentStoreAppVersion,
  ): CurrentStoreAppVersionEntity {
    return {
      store: value.store,
      minRequiredVersion: value.minRequiredVersion,
      storeVersion: {
        versionString: value.storeVersion?.versionString,
        buildNumber: value.storeVersion?.buildNumber,
      },
    };
  }
}
