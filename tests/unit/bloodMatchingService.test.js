const { scoreDistance, scoreAvailability } = require('../../server/services/blood/bloodMatchingService');

describe('bloodMatchingService scoring', () => {
  test('scoreDistance returns 100 at zero distance', () => {
    expect(scoreDistance(0)).toBe(100);
  });

  test('scoreDistance returns 0 at or beyond the max distance', () => {
    expect(scoreDistance(25)).toBe(0);
    expect(scoreDistance(50)).toBe(0);
  });

  test('scoreDistance decreases monotonically as distance increases', () => {
    expect(scoreDistance(5)).toBeGreaterThan(scoreDistance(15));
  });

  test('scoreAvailability caps at 100 once the cap is reached', () => {
    expect(scoreAvailability(20, 10)).toBe(100);
  });

  test('scoreAvailability scales linearly below the cap', () => {
    expect(scoreAvailability(5, 10)).toBe(50);
  });
});
