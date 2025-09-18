import PublishDateText from '@app/features/actions/presentation/components/PublishDateText';
import MultipleMediaPreviewCard from '@app/features/proposals/presentation/screens/preview/StoryProposalPreview/components/MultipleMediaPreviewCard';
import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import DownloadProposalContentButtons from '../DownloadProposalContentButtons';

const MultipleMultimediaActionPreview = () => {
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

export default MultipleMultimediaActionPreview;
