import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { FEATURES } from './config/features';
const defaults = { ...FEATURES };
let mockUser, mockLoading;
const mockChargingMount = jest.fn();
// Jest 27 does not resolve this package's exports map. Resolve its CJS entry to
// exercise the installed, real router (including browser history and redirects).
jest.mock('react-router-dom', () => {
  global.TextEncoder = require('util').TextEncoder;
  global.TextDecoder = require('util').TextDecoder;
  const path = require('path');
  const fs = require('fs');
  const domDirectory = path.dirname(require.resolve('react-router-dom/package.json'));
  // npm may nest react-router under react-router-dom or hoist it.
  const entry = [path.join(domDirectory, 'node_modules/react-router/dist/development/index.js'), path.join(domDirectory, '../react-router/dist/development/index.js')].find(file => fs.existsSync(file));
  return require(entry);
}, { virtual: true });
jest.mock('@/App.css', () => ({}), { virtual: true });
jest.mock('@/context/ThemeContext', () => ({ ThemeProvider: ({ children }) => children, useTheme: () => ({ theme: "light", toggle: jest.fn() }) }), { virtual: true });
jest.mock('@/context/AuthContext', () => ({ AuthProvider: ({ children }) => children, useAuth: () => ({ user: mockUser, loading: mockLoading }) }), { virtual: true });
jest.mock('./context/AuthContext', () => ({ useAuth: () => ({ user: mockUser, loading: mockLoading }) }));
jest.mock('@/components/ui/sonner', () => ({ Toaster: () => null }), { virtual: true });
jest.mock('@/components/ProtectedRoute', () => require('./components/ProtectedRoute'), { virtual: true });
jest.mock('@/pages/Login', () => () => <p>Login screen</p>, { virtual: true });
jest.mock('@/pages/customer/CustomerProfile', () => () => <p>Customer profile</p>, { virtual: true });
jest.mock('@/pages/customer/CustomerHome', () => () => <p>Customer dashboard</p>, { virtual: true });
jest.mock('@/pages/customer/ChargerPage', () => () => { mockChargingMount(); return <p>Charger page</p>; }, { virtual: true });
jest.mock('@/pages/customer/LivePage', () => () => { mockChargingMount(); return <p>Live page</p>; }, { virtual: true });
jest.mock('@/pages/customer/WalletPage', () => () => { mockChargingMount(); return <p>Wallet page</p>; }, { virtual: true });
jest.mock('@/pages/customer/HistoryPage', () => () => { mockChargingMount(); return <p>History page</p>; }, { virtual: true });
jest.mock('./pages/customer/RepairNew', () => () => <p>Existing repair form</p>, { virtual: true });
jest.mock('@/pages/customer/RepairDetail', () => () => <p>Existing repair detail</p>, { virtual: true });
jest.mock('@/pages/customer/RepairsList', () => () => <p>Existing repair list</p>, { virtual: true });
jest.mock('@/pages/owner/OwnerDashboard', () => () => <p>Owner console</p>, { virtual: true });
jest.mock('@/pages/admin/AdminDashboard', () => () => <p>Admin console</p>, { virtual: true });
let container, root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true; jest.clearAllMocks(); Object.assign(FEATURES, defaults);
  window.scrollTo = jest.fn(); sessionStorage.clear();
  mockUser = { role: 'customer' }; mockLoading = false;
  container = document.createElement('div'); document.body.appendChild(container); root = createRoot(container);
});
afterEach(() => { act(() => root.unmount()); container.remove(); Object.assign(FEATURES, defaults); });
const mount = async path => { window.history.replaceState({}, '', path); await act(async () => root.render(<App />)); };
test.each(['/app/wallet', '/app/history', '/app/charger/IND000001', '/app/live/session-1'])('disabled route %s redirects without mounting charging page', async path => {
  await mount(path); expect(window.location.pathname).toBe('/app'); expect(container.textContent).toContain('Customer dashboard'); expect(mockChargingMount).not.toHaveBeenCalled();
});
test.each([['/repairs', 'list'], ['/repairs/new', 'form'], ['/repairs/r1', 'detail']])('authenticated repair route %s stays available', async (path, page) => {
  await mount(path); expect(window.location.pathname).toBe(path); expect(container.textContent).toContain(`Existing repair ${page}`);
});
test.each(['/app', '/repairs/r1', '/app/charger/IND000001'])('unauthenticated %s still requires login', async path => {
  mockUser = null; await mount(path); expect(window.location.pathname).toBe('/login'); expect(mockChargingMount).not.toHaveBeenCalled();
});
test('session loading does not prematurely redirect', async () => {
  mockUser = null; mockLoading = true; await mount('/repairs/new'); expect(window.location.pathname).toBe('/repairs/new'); expect(container.textContent).not.toContain('Existing repair form');
});
test.each([['/app/wallet', 'wallet'], ['/app/history', 'charging'], ['/app/charger/IND000001', 'charging'], ['/app/live/s1', 'charging']])('enabled route %s renders preserved page', async (path, feature) => {
  FEATURES[feature] = true; await mount(path); expect(window.location.pathname).toBe(path); expect(mockChargingMount).toHaveBeenCalled();
});
test.each([['owner', '/owner', 'Owner console'], ['admin', '/admin', 'Admin console']])('%s console remains directly accessible', async (role, path, text) => {
  mockUser = { role }; await mount(path); expect(window.location.pathname).toBe(path); expect(container.textContent).toContain(text);
});
test.each([['customer', '/app'], ['owner', '/owner']])('%s cannot access an admin console', async (role, destination) => {
  mockUser = { role }; await mount('/admin'); expect(window.location.pathname).toBe(destination); expect(container.textContent).not.toContain('Admin console');
});
test('signed-out admin route requires login', async () => {
  mockUser = null; await mount('/admin'); expect(window.location.pathname).toBe('/login'); expect(container.textContent).not.toContain('Admin console');
});

test.each(['/', '/services', '/about', '/how-it-works', '/faq', '/privacy-policy', '/data-deletion'])('public page %s renders without a session', async path => {
  mockUser = null; await mount(path); expect(window.location.pathname).toBe(path);
  expect(container.querySelector('h1')).not.toBeNull();
  expect(container.textContent).toContain('Independent, multi-brand service');
  expect(document.querySelector('link[rel="canonical"]').href).toBe('https://evchargerrepair.in' + path);
  expect(container.querySelector('a[href="/repairs/new"]')).not.toBeNull();
});
test.each([
  ['/privacy-policy', 'Privacy Policy'],
  ['/data-deletion', 'Data-deletion Instructions'],
])('policy page %s exposes approved contact and footer links', async (path, heading) => {
  mockUser = null; await mount(path);
  expect(container.querySelectorAll('h1')).toHaveLength(1);
  expect(container.querySelector('h1').textContent).toBe(heading);
  expect(container.querySelector('a[href="mailto:rushx779@gmail.com"]')).not.toBeNull();
  expect(container.querySelector('a[href="/privacy-policy"]')).not.toBeNull();
  expect(container.querySelector('a[href="/data-deletion"]')).not.toBeNull();
});
test.each([
  ['/privacy-policy/', 'Privacy Policy', 'https://evchargerrepair.in/privacy-policy'],
  ['/data-deletion/', 'Data-deletion Instructions', 'https://evchargerrepair.in/data-deletion'],
  ['/Privacy-Policy/', 'Privacy Policy', 'https://evchargerrepair.in/privacy-policy'],
  ['/privacy%2Dpolicy/', 'Privacy Policy', 'https://evchargerrepair.in/privacy-policy'],
  ['/Data-Deletion/', 'Data-deletion Instructions', 'https://evchargerrepair.in/data-deletion'],
  ['/data%2Ddeletion/', 'Data-deletion Instructions', 'https://evchargerrepair.in/data-deletion'],
])('policy trailing-slash route %s renders canonical content', async (path, heading, canonical) => {
  mockUser = null; await mount(path);
  expect(container.querySelector('h1').textContent).toBe(heading);
  expect(document.querySelector('link[rel="canonical"]').href).toBe(canonical);
});
test('optional sign-in retains the repair destination after guest intake is offered', async () => {
  mockUser = null; await mount('/repairs/new');
  expect(container.querySelector('form[aria-label="Guest repair enquiry"]')).not.toBeNull();
  await act(async () => container.querySelector('a[href="/login"]').click());
  expect(sessionStorage.getItem('rushx.repair-destination')).toBe('/repairs/new');
});


test('homepage search preview leads with repair process while visit contacts remain snippet eligible', async () => {
  mockUser = null;
  // Static branding metadata must be reused rather than duplicated on navigation.
  const siteName = document.createElement('meta');
  siteName.setAttribute('property', 'og:site_name');
  siteName.content = 'RushX';
  document.head.appendChild(siteName);
  await mount('/');
  expect(document.title).toBe('Transparent EV charger repair in Delhi NCR | RushX');
  expect(document.querySelector('meta[name="description"]').content).toBe('RushX assesses your EV charger, explains the findings and quotation, and seeks approval before repair—with clear progress updates throughout the repair lifecycle.');
  const address = container.querySelector('[aria-labelledby="coverage-heading"]');
  expect(address.hasAttribute('data-nosnippet')).toBe(false);
  expect(address.querySelector('a[href="tel:+918528077908"]').textContent).toBe('+91 85280 77908');
  const contactChat = address.querySelector('a[href^="https://wa.me/918528077908"]');
  expect(contactChat.target).toBe('_blank');
  expect(contactChat.rel).toContain('noopener');
  expect(address.textContent).toContain('C-29/184');
  expect(address.textContent).toContain('C-29/184, behind Zakir Nagar Post Office, New Delhi Delhi 110025.');
  expect(address.textContent).not.toContain('Jamia Nagar');
  const summary = container.querySelector('[aria-label="Repair process at a glance"]');
  expect([...summary.querySelectorAll('li')].map(x => x.textContent)).toEqual(['Assessment', 'Quotation & approval', 'Repair & testing', 'Return']);
  expect(container.querySelector('.rx-story-next a[href="/how-it-works"]').textContent).toContain('See how it works');
  expect(container.querySelector('.rx-lead').textContent).toContain('New Delhi');
  expect(container.querySelector('.rx-lead').textContent).not.toContain('Jamia Nagar');
  await act(async () => container.querySelector('a[href="/services"]').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })));
  expect(window.location.pathname).toBe('/services');
  expect(document.querySelectorAll('meta[property="og:site_name"]')).toHaveLength(1);
  expect(document.title).toBe('Transparent EV charger repair in Delhi NCR | RushX');
  await act(async () => root.unmount());
  root = createRoot(container);
  siteName.remove();
});


test('Home navigation returns from Services, marks the root active and closes the menu', async () => {
  mockUser = null;
  await mount('/services');
  const nav = container.querySelector('[aria-label="Main navigation"]');
  const home = nav.querySelector('a');
  expect(home.textContent).toBe('Home');
  expect(home.getAttribute('href')).toBe('/');
  expect(home.hasAttribute('aria-current')).toBe(false);
  await act(async () => container.querySelector('.rx-menu-toggle').click());
  expect(nav.classList.contains('is-open')).toBe(true);
  await act(async () => home.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })));
  expect(window.location.pathname).toBe('/');
  expect(home.getAttribute('aria-current')).toBe('page');
  expect(nav.classList.contains('is-open')).toBe(false);
  expect(container.querySelector('.rx-menu-toggle').getAttribute('aria-expanded')).toBe('false');
  expect(container.querySelector('h1').textContent).toContain('Repair when possible.');
});


test('navbar repair request opens guest intake and closes the menu', async () => {
  mockUser = null;
  await mount('/');
  const nav = container.querySelector('[aria-label="Main navigation"]');
  const request = nav.querySelector('a[href="/repairs/new"]');
  expect(request.textContent).toBe('Request a repair');
  expect(nav.textContent).not.toContain('Track a repair');
  expect(nav.querySelector('a[href="/login"]').textContent).toBe('Sign In');
  await act(async () => container.querySelector('.rx-menu-toggle').click());
  await act(async () => request.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })));
  expect(window.location.pathname).toBe('/repairs/new');
  expect(container.querySelector('form[aria-label="Guest repair enquiry"]')).not.toBeNull();
});

jest.mock('@/lib/utils', () => require('./lib/utils'), { virtual: true });
