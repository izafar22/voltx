import { repairCampaignDestination } from './repairCampaign';
jest.mock('react-router-dom', () => ({ useLocation: () => ({ search: '' }) }), { virtual: true });
test('preserves supported ad identifiers and UTMs only in the internal URL', () => {
  const path = repairCampaignDestination('?gclid=synthetic+click&gbraid=synthetic-braid&wbraid=synthetic-web&utm_source=google&utm_campaign=nexon&utm_medium=cpc&email=private&redirect=https://evil.example');
  const url = new URL(path, 'https://evchargerrepair.in');
  expect(url.pathname).toBe('/repairs/new');
  expect(url.searchParams.get('gclid')).toBe('synthetic click');
  expect(url.searchParams.get('gbraid')).toBe('synthetic-braid');
  expect(url.searchParams.get('wbraid')).toBe('synthetic-web');
  expect(url.searchParams.get('utm_campaign')).toBe('nexon');
  expect(url.searchParams.has('email')).toBe(false);
  expect(url.searchParams.has('redirect')).toBe(false);
});
test('bounds values and keeps untagged requests unchanged', () => {
  expect(repairCampaignDestination('')).toBe('/repairs/new');
  expect(repairCampaignDestination('?gclid=' + 'x'.repeat(1025))).toBe('/repairs/new');
});
