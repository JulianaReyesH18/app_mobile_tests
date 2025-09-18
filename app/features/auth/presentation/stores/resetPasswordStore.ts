import {appConfig} from '@app/common/constants/apiConstants';
import {
  DEFAULT_COUNTRY,
  DEFAULT_COUNTRY_CODE,
} from '@app/common/constants/countryConstants';
import {BuildType} from '@app/common/utils/EnvironmentManager';
import {VerificationCodeChannel} from '@app/features/auth/domain/data_sources/verificationCodeDataSource';
import {Country} from 'react-native-country-picker-modal';
import {create} from 'zustand';

const isDev = appConfig !== BuildType.PRODUCTION;

export const CODE_WAIT_SECONDS = isDev ? 15 : 120;
export const CODE_LENGTH = 6;

const INTERVAL_DELAY = 1000;

interface ResetPasswordStore
  extends ResetPasswordStoreState,
    ResetPasswordStoreActions {}

interface ResetPasswordStoreActions {
  setRequestNewCodeRemainingSeconds: (
    requestNewCodeRemainingSeconds: number,
  ) => void;
  setPhoneNumber: (phoneNumber: string) => void;
  setNewPassword: (newPassword: string) => void;
  setConfirmPassword: (confirmPassword: string) => void;
  setOtpCode: (otpCode: string) => void;
  setOtpChannel: (otpChannel: VerificationCodeChannel) => void;
  startRequestNewCodeTimer: () => void;
  stopRequestNewCodeTimer: () => void;
  setResetPasswordToken: (resetPasswordToken: string) => void;
  resetState: () => void;
  setCountry: (country: Country) => void;
  setError: (error: Partial<ResetPasswordError>) => void;
}

interface ResetPasswordStoreState {
  country: Country;
  countryCode: string;
  phoneNumber: string;
  newPassword: string;
  confirmPassword: string;
  otpCode: string;
  otpChannel: VerificationCodeChannel;
  requestNewCodeRemainingSeconds: number;
  intervalId?: NodeJS.Timeout; // Define type for interval ID
  resetPasswordToken: string;
  error: ResetPasswordError;
}

interface ResetPasswordError {
  password: string | null;
  confirmPassword: string | null;
}

const resetPasswordStoreInitialState: ResetPasswordStoreState = {
  country: DEFAULT_COUNTRY,
  countryCode: DEFAULT_COUNTRY_CODE,
  phoneNumber: '',
  otpCode: '',
  otpChannel: VerificationCodeChannel.WHATSAPP,
  newPassword: '',
  confirmPassword: '',
  requestNewCodeRemainingSeconds: 0,
  resetPasswordToken: '',
  error: {
    password: null,
    confirmPassword: null,
  },
};

export const useResetPasswordStore = create<ResetPasswordStore>(set => ({
  ...resetPasswordStoreInitialState,
  setPhoneNumber: (phoneNumber: string) =>
    set(_ => ({phoneNumber: phoneNumber.replace(/\D/g, '')})),
  setNewPassword: (newPassword: string) =>
    set(_ => ({newPassword: newPassword})),
  setConfirmPassword: (confirmPassword: string) =>
    set(_ => ({confirmPassword: confirmPassword})),
  setOtpCode: (otpCode: string) => set(_ => ({otpCode})),
  setOtpChannel: (otpChannel: VerificationCodeChannel) =>
    set(_ => ({otpChannel})),
  setRequestNewCodeRemainingSeconds: (requestNewCodeRemainingSeconds: number) =>
    set(_ => ({
      requestNewCodeRemainingSeconds: requestNewCodeRemainingSeconds,
    })),
  startRequestNewCodeTimer: () => {
    set((state: ResetPasswordStore) => {
      clearInterval(state.intervalId);
      state.requestNewCodeRemainingSeconds = CODE_WAIT_SECONDS;
      return {
        ...state,
        intervalId: undefined, // Clear interval ID
      };
    });

    const intervalId = setInterval(() => {
      set((state: ResetPasswordStore) => {
        const newSeconds = state.requestNewCodeRemainingSeconds - 1;
        if (newSeconds <= 0) {
          clearInterval(state.intervalId); // Stop the interval when it reaches 0
          return {requestNewCodeRemainingSeconds: 0, intervalId: undefined};
        }
        return {requestNewCodeRemainingSeconds: newSeconds};
      });
    }, INTERVAL_DELAY);

    set(() => ({
      intervalId,
    }));
  },
  stopRequestNewCodeTimer: () => {
    set((state: ResetPasswordStore) => {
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
  setCountry: (country: Country) =>
    set(_ => ({countryCode: `+${country.callingCode[0]}`, country})),
  setError: (error: Partial<ResetPasswordError>) =>
    set(state => ({error: {...state.error, ...error}})),
}));
