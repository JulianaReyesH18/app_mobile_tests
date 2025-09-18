import {
  TokenFetcher,
  TokenUpdater,
} from '../data_sources/deviceTokenDataSource';

interface DeviceTokenRepository extends TokenFetcher, TokenUpdater {}

export default DeviceTokenRepository;
