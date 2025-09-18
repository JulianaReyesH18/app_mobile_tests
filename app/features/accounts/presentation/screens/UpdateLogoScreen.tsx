import React from 'react';
import {useAccountStore} from '@app/features/accounts/presentation/stores/accountStore';
import UploadAccountLogoScreen from '../components/EditAccountLogo/UploadAccountLogoScreen';
import CropAccountLogoScreen from '../components/EditAccountLogo/CropAccountLogoScreen';

const UpdateLogoScreen = () => {
  const {loadSelectedAccountLogo} = useAccountStore();

  if (loadSelectedAccountLogo) {
    return <CropAccountLogoScreen />;
  }

  return <UploadAccountLogoScreen />;
};

export default UpdateLogoScreen;
