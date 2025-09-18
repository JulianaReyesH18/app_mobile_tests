import {ReactElement} from 'react';
import {create} from 'zustand';

interface showAlertProps {
  title?: string;
  message?: string;
  type?: 'info' | 'error' | 'warning' | 'success';
  timeout?: number;
  autoHide?: boolean;
  showIcon?: boolean;
  iconPosition?: 'start' | 'center' | 'end';
  iconSource?: string | ReactElement;
  actionComponent?: React.ReactNode;
  onTimeout?: () => void;
  onShow?: () => void;
}

interface GlobalAlertStoreState {
  title?: string;
  message?: string;
  type?: 'info' | 'error' | 'warning' | 'success';
  show: boolean;
  timeout?: number;
  autoHide?: boolean;
  showIcon?: boolean;
  iconPosition?: 'start' | 'center' | 'end';
  iconSource?: string | ReactElement;
  timestamp?: number;
  actionComponent?: React.ReactNode;
}

interface GlobalAlertStoreActions {
  showAlert: ({
    title,
    message,
    type,
    timeout,
    autoHide,
    showIcon,
    iconSource,
    iconPosition,
    actionComponent,
    onTimeout,
    onShow,
  }: showAlertProps) => void;
  hideAlert: () => void;
}

const DEFAULT_ALERT_TIMEOUT = 3000;
let timeoutId: NodeJS.Timeout | null;

export const userGlobalAlertStore = create<
  GlobalAlertStoreState & GlobalAlertStoreActions
>(set => ({
  show: false,
  autoHide: true,
  timeout: 3000,
  showAlert: ({
    title,
    message,
    type,
    autoHide = true,
    actionComponent,
    iconSource,
    iconPosition = 'center',
    onTimeout,
    onShow,
    ...alertParams
  }) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    const timestamp = new Date().getTime();
    set(() => ({
      actionComponent,
      iconSource,
      iconPosition,
      show: true,
      title,
      message,
      type,
      autoHide,
      timestamp,
      onShow,
      ...alertParams,
    }));
    onShow?.();
    if (!autoHide) return;
    timeoutId = setTimeout(() => {
      set({
        show: false,
        title: '',
        message: '',
        type: undefined,
      });
      onTimeout?.();
    }, alertParams?.timeout || DEFAULT_ALERT_TIMEOUT);
  },
  hideAlert: () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    set({
      show: false,
    });
  },
}));
