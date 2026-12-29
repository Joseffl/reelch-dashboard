export const CAMPAIGN_COUNTRY = 'Nigeria';
// Keep in sync with frontend/src/lib/locations.ts.
export const campaignLocations = new Set(['Anywhere in Nigeria', 'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Federal Capital Territory', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara']);
const nationwide = new Set(['anywhere in nigeria', 'anywhere', 'nigeria']);
export function campaignLocationAllows(location: unknown, promoter: { city?: string | null }) {
  const target = typeof location === 'string' ? location.trim().toLowerCase() : 'anywhere';
  return nationwide.has(target) || promoter.city?.trim().toLowerCase() === target;
}
