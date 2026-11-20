const featureFlagsQueryKeys = {
  all: ['feature-flags'] as const,
  list: () => [...featureFlagsQueryKeys.all, 'list'] as const,
};

export default featureFlagsQueryKeys;
