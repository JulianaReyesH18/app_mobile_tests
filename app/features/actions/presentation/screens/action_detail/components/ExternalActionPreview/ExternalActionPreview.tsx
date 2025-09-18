import {View} from 'react-native';
import React from 'react';
import InfoExternalPreviewCard from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/components/InfoExternalPreviewCard';
import PublishDateText from '@app/features/actions/presentation/components/PublishDateText';
import tw from 'styles';
import DownloadProposalContentButtons from '../DownloadProposalContentButtons';

const ExternalActionPreview = () => {
  return (
    <View style={tw`w-full flex-1`}>
      <View style={tw`flex-1 pb-4`}>
        <InfoExternalPreviewCard />
      </View>
      <View style={tw`p-4`}>
        <DownloadProposalContentButtons />
        <View style={tw`pt-4`} />
        <PublishDateText />
      </View>
    </View>
  );
};

export default ExternalActionPreview;
