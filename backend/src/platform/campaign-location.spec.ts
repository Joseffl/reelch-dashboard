import { describe, expect, it } from 'vitest';
import { campaignLocationAllows, campaignLocations } from './campaign-location.js';

describe('campaign locations', () => {
  it('opens nationwide campaigns to every promoter', () => {
    for (const location of ['Anywhere in Nigeria', 'Anywhere', 'Nigeria', undefined]) expect(campaignLocationAllows(location, {})).toBe(true);
  });
  it('matches state campaigns against the promoter location', () => {
    expect(campaignLocationAllows('Lagos', { city: 'lagos' })).toBe(true);
    expect(campaignLocationAllows('Lagos', { city: 'Kano' })).toBe(false);
    expect(campaignLocationAllows('Lagos', {})).toBe(false);
  });
  it('offers the 36 states, the FCT and a nationwide option only', () => {
    expect(campaignLocations.size).toBe(38);
    expect(campaignLocations.has('Kano') && campaignLocations.has('Federal Capital Territory')).toBe(true);
    expect(campaignLocations.has('United States')).toBe(false);
  });
});
