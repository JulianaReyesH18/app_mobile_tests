import {t} from 'i18next';
import React from 'react';

import AppBar from '@app/common/components/AppBar';
import FeedbackCounter from '../../../components/FeedbackCounter';

interface ConversationHeaderProps {
  limit?: number;
  done?: number;
}

const ConversationHeader = ({limit, done}: ConversationHeaderProps) => {
  return (
    <AppBar
      title={t('proposals.conversation.headerTitle')}
      showOrbidiIsotype={false}
      bottomComponent={<FeedbackCounter limit={limit} done={done} />}
      titleFontSize={14}
      leadingIcon="close"
      backgroundColor="white"
      elevation={1}
    />
  );
};

export default ConversationHeader;
