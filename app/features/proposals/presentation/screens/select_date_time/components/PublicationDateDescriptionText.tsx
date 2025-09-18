import React from 'react';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';

export const PublicationDateDescriptionText: React.FC = () => {
  const {t} = useTranslation();
  return (
    <OrbidiText
      text={t('proposals.updatePublishDate.publicationDateDescription')}
      style={tw`text-14px font-500 text-textSoft`}
    />
  );
};

export default PublicationDateDescriptionText;
