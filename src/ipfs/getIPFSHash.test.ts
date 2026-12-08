import { dataLength, isHexString } from 'ethers';

import { Ipfs } from './Ipfs';

const VALID_IPFS_CID = 'QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG'; // Example CID

describe('get32BytesIPFSHash & getIPFSCidFromHexBytes', () => {
  const ipfsApi = new Ipfs();

  it('should convert a valid IPFS CID to a 32-byte hex string and back', () => {
    const ipfsCid = VALID_IPFS_CID;
    const hexBytes = ipfsApi.get32BytesIPFSHash(ipfsCid);
    const convertedCid = ipfsApi.getIPFSCidFromHexBytes(hexBytes);

    expect(isHexString(hexBytes)).toBe(true);
    expect(dataLength(hexBytes)).toBe(32);
    expect(hexBytes).toBe('0x9d6c2be50f706953479ab9df2ce3edca90b68053c00b3004b7f0accbe1e8eedf');
    expect(convertedCid).toBe(ipfsCid);
  });

  it('should throw an error for an invalid IPFS CID', () => {
    const invalidCid = 'InvalidCID';
    expect(() => ipfsApi.get32BytesIPFSHash(invalidCid)).toThrow();

    const invalidHex = '0x12345';
    expect(() => ipfsApi.getIPFSCidFromHexBytes(invalidHex)).toThrow();
  });

  it('should throw an error for an empty string', () => {
    expect(() => ipfsApi.get32BytesIPFSHash('')).toThrow('Invalid IPFS hash');
    expect(() => ipfsApi.getIPFSCidFromHexBytes('')).toThrow('Input must be a 32-byte hex string');
  });
});
