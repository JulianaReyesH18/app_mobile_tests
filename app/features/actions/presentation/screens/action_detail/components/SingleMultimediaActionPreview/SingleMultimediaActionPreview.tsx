import {View} from 'react-native';
import React from 'react';
import MultipleMediaPreviewCard from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/components/MultipleMediaPreviewCard';
import PublishDateText from '@app/features/actions/presentation/components/PublishDateText';
import tw from 'styles';
import DownloadProposalContentButtons from '../DownloadProposalContentButtons';

const SingleMultimediaActionPreview = () => {
  return (
    <View>
      <View style={tw`flex-1 mb-4`}>
        <MultipleMediaPreviewCard />
      </View>
      <View style={tw`pb-4`}>
        <DownloadProposalContentButtons />
        <View style={tw`pt-4`} />
        <PublishDateText />
      </View>
    </View>
  );
};

export default SingleMultimediaActionPreview;
