import { sha256 } from '../common/crypto.util';

describe('crypto util', () => {
  it('hashes deterministically', () => {
    expect(sha256('abc')).toEqual(sha256('abc'));
    expect(sha256('abc')).not.toEqual(sha256('abcd'));
  });
});
