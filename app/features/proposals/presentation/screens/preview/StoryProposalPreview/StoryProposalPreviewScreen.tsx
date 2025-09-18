import React from 'react';
import {SafeAreaView, ScrollView} from 'react-native';
import tw from 'styles';
import StoryPreviewCard from './components/StoryPreviewCard';

const StoryProposalPreviewScreen = () => {
  return (
    <ScrollView
      contentContainerStyle={tw`android:pb-10 ios:pb-20`}
      showsVerticalScrollIndicator={false}>
      <SafeAreaView style={tw`pb-20 mx-4`}>
        <StoryPreviewCard />
      </SafeAreaView>
    </ScrollView>
  );
};

export default StoryProposalPreviewScreen;
