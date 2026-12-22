import { describe, expect, it } from 'vitest';

import { enlargePlan, MAX_PIXELS } from '../src/agent/preview/enlarge.js';

describe('enlargePlan', () => {
    it('doubles images that fit doubled', () => {
        expect(enlargePlan(680, 360)).toEqual({ factor: 2, strips: 1 });
        expect(enlargePlan(1440, 900)).toEqual({ factor: 2, strips: 1 });
    });
    it('cuts tall full-page screenshots into doubled strips', () => {
        const p = enlargePlan(1440, 2400);
        expect(p.factor).toBe(2);
        expect(p.strips).toBe(3);
        expect(((1440 * 2400) / p.strips) * 4).toBeLessThanOrEqual(MAX_PIXELS);
    });
    it('leaves alone what would need a blended (non-whole) factor or too many strips', () => {
        expect(enlargePlan(3000, 2000)).toEqual({ factor: 1, strips: 1 });
        expect(enlargePlan(1440, 9000)).toEqual({ factor: 1, strips: 1 });
        expect(enlargePlan(0, 100)).toEqual({ factor: 1, strips: 1 });
    });
});
