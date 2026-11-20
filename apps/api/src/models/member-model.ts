export enum MemberAccessStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export type TMember = {
  id: string;
  email: string;
  createdAt: Date;
  emailVerifiedAt?: Date;
  googleLinked: boolean;
  accessStatus: MemberAccessStatus;
};
