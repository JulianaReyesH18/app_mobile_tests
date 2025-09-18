import {View} from 'react-native';
import React from 'react';
import SingleVideoPreviewCard from '@app/features/proposals/presentation/components/SingleVideoPreviewCard';
import PublishDateText from '@app/features/actions/presentation/components/PublishDateText';
import tw from 'styles';
import DownloadProposalContentButtons from '../DownloadProposalContentButtons';

const SingleVideoPostActionPreview = () => {
  return (
    <View style={tw`flex items-center`}>
      <SingleVideoPreviewCard />
      <View style={tw`pb-4 px-3`}>
        <DownloadProposalContentButtons />
        <View style={tw`pt-4`} />
        <PublishDateText />
      </View>
    </View>
  );
};

export default SingleVideoPostActionPreview;
