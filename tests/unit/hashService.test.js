const { hashPayload, canonicalize, sha256 } = require('../../server/services/blockchain/hashService');

describe('hashService', () => {
  test('canonicalize produces identical output regardless of key order', () => {
    const a = canonicalize({ b: 2, a: 1 });
    const b = canonicalize({ a: 1, b: 2 });
    expect(a).toBe(b);
  });

  test('hashPayload is deterministic for equivalent objects', () => {
    const h1 = hashPayload({ bloodGroup: 'O+', hospital: 'abc123' });
    const h2 = hashPayload({ hospital: 'abc123', bloodGroup: 'O+' });
    expect(h1).toBe(h2);
  });

  test('hashPayload changes when data changes', () => {
    const h1 = hashPayload({ units: 1 });
    const h2 = hashPayload({ units: 2 });
    expect(h1).not.toBe(h2);
  });

  test('sha256 returns a 64-character hex string', () => {
    const hash = sha256('hello world');
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });
});
