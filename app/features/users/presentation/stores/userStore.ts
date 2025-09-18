import {create} from 'zustand';
import {UserEntity} from '../../domain/entities/User';

interface UserStore {
  user: UserEntity | null;
  setUser: (user: UserEntity | null) => void;
}

export const useUserStore = create<UserStore>(set => ({
  user: null,
  setUser: (user: UserEntity | null) => set(_ => ({user})),
}));
