import {appConfig} from '@app/common/constants/apiConstants';
import {BuildType} from '@app/common/utils/EnvironmentManager';
import {create} from 'zustand';

const isDev = appConfig !== BuildType.PRODUCTION;

export const CODE_WAIT_SECONDS = isDev ? 15 : 120;
export const CODE_LENGTH = 6;

interface ForgotPasswordStore {
  email: string;
  newPassword: string;
  confirmPassword: string;
  otpCode: string;
  requestNewCodeRemainingSeconds: number;
  intervalId?: NodeJS.Timeout; // Define type for interval ID
  resetPasswordToken: string;
  setRequestNewCodeRemainingSeconds: (
    requestNewCodeRemainingSeconds: number,
  ) => void;
  setEmail: (email: string) => void;
  setNewPassword: (newPassword: string) => void;
  setConfirmPassword: (confirmPassword: string) => void;
  setOtpCode: (otpCode: string) => void;
  startRequestNewCodeTimer: () => void;
  stopRequestNewCodeTimer: () => void;
  setResetPasswordToken: (resetPasswordToken: string) => void;
  resetState: () => void;
}

export const useForgotPasswordStore = create<ForgotPasswordStore>(set => ({
  email: '',
  otpCode: '',
  newPassword: '',
  confirmPassword: '',
  requestNewCodeRemainingSeconds: CODE_WAIT_SECONDS,
  autoSlideIntervalId: undefined,
  resetPasswordToken: '',
  setEmail: (email: string) => set(_ => ({email: email})),
  setNewPassword: (newPassword: string) =>
    set(_ => ({newPassword: newPassword})),
  setConfirmPassword: (confirmPassword: string) =>
    set(_ => ({confirmPassword: confirmPassword})),
  setOtpCode: (otpCode: string) => set(_ => ({otpCode: otpCode})),
  setRequestNewCodeRemainingSeconds: (requestNewCodeRemainingSeconds: number) =>
    set(_ => ({
      requestNewCodeRemainingSeconds: requestNewCodeRemainingSeconds,
    })),
  startRequestNewCodeTimer: () => {
    set((state: ForgotPasswordStore) => {
      clearInterval(state.intervalId);
      state.requestNewCodeRemainingSeconds = CODE_WAIT_SECONDS;
      return {
        ...state,
        intervalId: undefined, // Clear interval ID
      };
    });

    const intervalId = setInterval(() => {
      set((state: ForgotPasswordStore) => {
        const newSeconds = state.requestNewCodeRemainingSeconds - 1;
        if (newSeconds <= 0) {
          clearInterval(state.intervalId); // Stop the interval when it reaches 0
          return {requestNewCodeRemainingSeconds: 0, intervalId: undefined};
        }
        return {requestNewCodeRemainingSeconds: newSeconds};
      });
    }, 1000);

    set(() => ({
      intervalId,
    }));
  },
  stopRequestNewCodeTimer: () => {
    set((state: ForgotPasswordStore) => {
      if (state.intervalId) {
        clearInterval(state.intervalId);
        state.requestNewCodeRemainingSeconds = CODE_WAIT_SECONDS;
      }
      return {
        ...state,
        intervalId: undefined, // Clear interval ID
      };
    });
  },
  setResetPasswordToken: (resetPasswordToken: string) =>
    set(_ => ({resetPasswordToken: resetPasswordToken})),
  resetState: () => {
    set(_ => ({
      newPassword: '',
      confirmPassword: '',
      email: '',
      resetPasswordToken: '',
    }));
  },
}));
