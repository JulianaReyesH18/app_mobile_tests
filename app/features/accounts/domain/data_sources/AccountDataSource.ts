interface AccountDataSource {
  saveSelectedAccount(accountUuid: string): boolean;
  getSelectedAccount(): string;
  removeSelectedAccount(): void;
}

export default AccountDataSource;
