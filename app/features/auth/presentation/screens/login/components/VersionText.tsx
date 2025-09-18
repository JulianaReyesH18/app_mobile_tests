import OrbidiText from '@app/common/components/OrbidiText';
import {
  APP_BUILD_NUMBER,
  APP_VERSION,
} from '@app/common/constants/appConstants';
import React from 'react';
import tw from 'styles';

const VersionText = () => {
  return (
    <OrbidiText
      style={tw`m-2 text-xs text-center text-textSoft`}
      text={`v. ${APP_VERSION} (${APP_BUILD_NUMBER})`}
    />
  );
};

export default VersionText;
