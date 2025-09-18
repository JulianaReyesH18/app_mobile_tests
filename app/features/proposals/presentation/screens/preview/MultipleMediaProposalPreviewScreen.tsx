import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'; // Import the keyboard-aware component
import {Platform, SafeAreaView, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import MultipleMediaPreviewCard from './StoryProposalPreview/components/MultipleMediaPreviewCard';
import tw from 'styles';
import {useProposalPreviewStore} from '@app/features/proposals/presentation/stores/proposalPreviewStore';

const extraHeight = Platform.OS === 'android' ? 75 : 120;
const extraScrollHeight = Platform.OS === 'android' ? 0 : 75;

const MultipleMediaProposalPreviewScreen = () => {
  const {setTextInputFocus} = useProposalPreviewStore();

  const [keyboardDisplay, setKeyboardDisplay] = useState(false);
  const enableAutomaticScroll = Platform.OS === 'android' ? false : true;

  useEffect(() => {
    setTextInputFocus(keyboardDisplay);
  }, [keyboardDisplay]);

  const getContainerStyle = () => {
    if (Platform.OS === 'android') {
      if (keyboardDisplay) {
        return tw`pb-30`;
      }
      return tw`pb-55`;
    }
    if (keyboardDisplay) {
      return tw`pb-20`;
    }

    return tw`pb-65`;
  };

  return (
    <ScrollView
      contentContainerStyle={tw`android:pb-10 ios:pb-12`}
      showsVerticalScrollIndicator={false}>
      <SafeAreaView>
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={getContainerStyle()}
          extraHeight={extraHeight}
          extraScrollHeight={extraScrollHeight}
          keyboardShouldPersistTaps="handled"
          showsHorizontalScrollIndicator={false}
          enableOnAndroid={true}
          enableAutomaticScroll={enableAutomaticScroll}
          onKeyboardDidShow={() => setKeyboardDisplay(true)}
          onKeyboardDidHide={() => setKeyboardDisplay(false)}
          centerContent={!keyboardDisplay}>
          <MultipleMediaPreviewCard />
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </ScrollView>
  );
};

export default MultipleMediaProposalPreviewScreen;
