import {AccountEntity} from '@app/features/accounts/domain/entities/Account';

export interface UserEntity {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  accounts: AccountEntity[];
  getFullName: () => string;
}
