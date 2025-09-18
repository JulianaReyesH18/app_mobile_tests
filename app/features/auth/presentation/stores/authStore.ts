import {AuthenticatedUserEntity} from '@app/features/auth/domain/entities/authenticatedUser';
import {create} from 'zustand';

export enum AuthState {
  UNINITIALIZED = 'UNINITIALIZED',
  AUTHENTICATING = 'AUTHENTICATING',
  AUTHENTICATED = 'AUTHENTICATED',
  UNAUTHENTICATED = 'UNAUTHENTICATED',
}

interface AuthStoreState {
  email: string;
  phone: string;
  password: string;
  error: string;
  authenticatedUser: AuthenticatedUserEntity | null;
  authState: AuthState;
}

const AuthStoreInitialState: AuthStoreState = {
  email: '',
  phone: '',
  password: '',
  error: '',
  authenticatedUser: null,
  authState: AuthState.UNINITIALIZED,
};

interface AuthStoreActions {
  setAuthState: (authState: AuthState) => void;
  setAuthenticatedUser: (
    authenticatedUser: AuthenticatedUserEntity | null,
  ) => void;
  setError: (error: string) => void;
  setEmail: (email: string) => void;
  setPhone: (email: string) => void;
  setPassword: (password: string) => void;
}

export const useAuthStore = create<AuthStoreState & AuthStoreActions>(set => ({
  ...AuthStoreInitialState,
  setAuthState: (authState: AuthState) => set(_ => ({authState: authState})),
  setEmail: (value: string) => set(_ => ({email: value})),
  setPhone: (value: string) => set(_ => ({phone: value})),
  setPassword: (value: string) => set(_ => ({password: value})),
  setAuthenticatedUser: (authenticatedUser: AuthenticatedUserEntity | null) =>
    set(_ => ({authenticatedUser: authenticatedUser})),
  setError: (error: string) => set(_ => ({error: error})),
}));
