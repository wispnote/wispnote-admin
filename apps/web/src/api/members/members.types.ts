export type TMemberAccessStatus = 'pending' | 'approved' | 'rejected';

export type TMember = {
  id: string;
  email: string;
  createdAt: string;
  emailVerifiedAt?: string;
  googleLinked: boolean;
  accessStatus: TMemberAccessStatus;
};
