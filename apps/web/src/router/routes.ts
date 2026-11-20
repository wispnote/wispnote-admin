const routes = {
  login: { path: '/login', title: 'Sign in' },
  overview: { path: '/', title: 'Overview' },
  members: { path: '/members', title: 'Members' },
  featureFlags: { path: '/feature-flags', title: 'Feature flags' },
} as const;

export default routes;
