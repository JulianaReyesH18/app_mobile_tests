import PublishDateText from '@app/features/actions/presentation/components/PublishDateText';
import StoryPreviewCard from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/components/StoryPreviewCard';
import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import DownloadProposalContentButtons from '../DownloadProposalContentButtons';

const StoryActionPreview = () => {
  return (
    <View style={tw`flex items-center`}>
      <View style={tw`flex-1`}>
        <StoryPreviewCard />
      </View>
      <View style={tw`pb-4 px-4`}>
        <DownloadProposalContentButtons />
        <PublishDateText />
      </View>
    </View>
  );
};

export default StoryActionPreview;
