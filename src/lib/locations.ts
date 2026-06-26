/**
 * NOMAD dealer locations — shared between the locations page and the test-drive
 * funnel. The funnel uses the `id` to emit a `dealer_location` tracking entity, so
 * this data must stay the single source of truth (don't duplicate as plain strings).
 */

export interface Center {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  type: 'Experience Center' | 'Service Hub';
}

export const CENTERS: Center[] = [
  { id: 'den', name: 'NOMAD Denver', city: 'Denver', state: 'CO', address: '1450 Wynkoop St', phone: '(303) 555-0142', type: 'Experience Center' },
  { id: 'sea', name: 'NOMAD Seattle', city: 'Seattle', state: 'WA', address: '2200 Western Ave', phone: '(206) 555-0188', type: 'Experience Center' },
  { id: 'aus', name: 'NOMAD Austin', city: 'Austin', state: 'TX', address: '901 E 6th St', phone: '(512) 555-0119', type: 'Experience Center' },
  { id: 'bk', name: 'NOMAD Brooklyn', city: 'Brooklyn', state: 'NY', address: '55 Washington St', phone: '(718) 555-0167', type: 'Service Hub' },
  { id: 'bend', name: 'NOMAD Bend', city: 'Bend', state: 'OR', address: '375 SW Powerhouse Dr', phone: '(541) 555-0103', type: 'Service Hub' },
  { id: 'sf', name: 'NOMAD Bay Area', city: 'San Francisco', state: 'CA', address: '1 Letterman Dr', phone: '(415) 555-0151', type: 'Experience Center' },
];

export function getLocation(id: string): Center | undefined {
  return CENTERS.find((c) => c.id === id);
}
