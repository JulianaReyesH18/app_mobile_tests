export interface CurrentStoreAppVersionEntity {
  store: string;
  minRequiredVersion: number;
  storeVersion?: StoreVersionEntity;
}

export interface StoreVersionEntity {
  versionString: string;
  buildNumber: number;
}
