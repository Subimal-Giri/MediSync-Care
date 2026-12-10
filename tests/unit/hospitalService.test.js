const { haversineKm } = require('../../server/services/hospital/hospitalService');

describe('haversineKm', () => {
  test('returns 0 for identical coordinates', () => {
    expect(haversineKm([72.8, 19.0], [72.8, 19.0])).toBeCloseTo(0, 5);
  });

  test('returns a positive distance for two different points', () => {
    // Mumbai (Marine Lines) -> Mumbai (Andheri), roughly ~18km apart
    const km = haversineKm([72.8258, 18.9432], [72.8697, 19.1197]);
    expect(km).toBeGreaterThan(15);
    expect(km).toBeLessThan(25);
  });
});
