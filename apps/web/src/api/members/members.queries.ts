import { TMemberAccessStatus } from './members.types';

const membersQueryKeys = {
  all: ['members'] as const,
  list: (status: TMemberAccessStatus) => [...membersQueryKeys.all, 'list', status] as const,
};

export default membersQueryKeys;
