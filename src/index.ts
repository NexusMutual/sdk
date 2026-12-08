import * as deployments from '@nexusmutual/deployments';

import * as auth from './auth';
import * as constants from './constants';
import * as cover from './cover';
import * as ipfs from './ipfs';
import { NexusSDK } from './nexus-sdk';
import { ApiError } from './nexus-sdk-base';
import * as productApi from './product-api';
import * as quote from './quote';
import * as swap from './swap';
import * as types from './types';

// Explicit annotation: letting TS infer this spread inlines every ABI type into the
// emitted .d.ts, which exceeds the compiler's serialization limit (TS7056) on TS >= 5.5
type NexusSdkDefaultExport = typeof deployments &
  typeof swap &
  typeof types &
  typeof quote &
  typeof ipfs &
  typeof productApi &
  typeof constants &
  typeof cover &
  typeof auth & {
    NexusSDK: typeof NexusSDK;
    ApiError: typeof ApiError;
  };

const nexusSdk: NexusSdkDefaultExport = {
  ...deployments,
  ...swap,
  ...types,
  ...quote,
  ...ipfs,
  ...productApi,
  ...constants,
  ...cover,
  ...auth,
  NexusSDK,
  ApiError,
};

// Re-export everything from the deployments package (e.g. `addresses` and `abis`)
export * from '@nexusmutual/deployments';

export * from './product-api';

export * from './swap';

export * from './types';

export * from './ipfs';

export * from './quote';

export * from './cover';

export * from './auth';

export * from './constants';

export { NexusSDK } from './nexus-sdk';

export { ApiError } from './nexus-sdk-base';
export type { RequestConfig } from './nexus-sdk-base';

export default nexusSdk;
