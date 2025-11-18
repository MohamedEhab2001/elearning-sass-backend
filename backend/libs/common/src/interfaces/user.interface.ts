import { UserRole } from '../enums/user-role.enum';

export interface IUser {
  _id: string;
  email: string;
  role: UserRole;
  isEmailVerified: boolean;
  name?: string;
  tenantId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IJwtPayload {
  sub: string; // user id
  email: string;
  role: UserRole;
}
