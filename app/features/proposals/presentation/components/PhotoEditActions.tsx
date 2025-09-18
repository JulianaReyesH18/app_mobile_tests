import {Pressable, View} from 'react-native';
import React from 'react';
import {IconButton} from 'react-native-paper';
import tw from 'styles';

import {
  EditActions,
  useProposalImageFeedbackStore,
} from '../stores/proposalImageFeedback';
import TrashIcon from '@app/common/components/icons/TrashIcon';

const PhotoEditActions = () => {
  const {currentEditAction, setCurrentEditAction} =
    useProposalImageFeedbackStore();
  const isTextActive = currentEditAction === EditActions.text;
  const isMarkerActive = currentEditAction === EditActions.marker;
  const isDrawActive = currentEditAction === EditActions.draw;
  const isClearActive = currentEditAction === EditActions.clear;

  return (
    <View style={tw`flex-row items-center`}>
      <View style={tw`flex-1`}>
        <Pressable
          onPress={() => setCurrentEditAction(EditActions.clear)}
          style={tw`items-center justify-center bg-white border border-lightGrayBorderColor opacity-${
            isClearActive ? 65 : 100
          } rounded-md h-10 w-10`}>
          <TrashIcon />
        </Pressable>
      </View>
      <IconButton
        icon="format-text"
        iconColor="#20232D"
        size={20}
        onPress={() => setCurrentEditAction(EditActions.text)}
        style={tw`bg-white border border-lightGrayBorderColor opacity-${
          isTextActive ? 65 : 100
        } rounded-md h-10 w-10`}
      />
      <IconButton
        icon="pin-outline"
        iconColor="#20232D"
        size={20}
        onPress={() => setCurrentEditAction(EditActions.marker)}
        style={tw`bg-white border border-lightGrayBorderColor opacity-${
          isMarkerActive ? 65 : 100
        } rounded-md h-10 w-10`}
      />
      <IconButton
        icon="pencil-outline"
        iconColor="#20232D"
        size={20}
        onPress={() => setCurrentEditAction(EditActions.draw)}
        style={tw`bg-white border border-lightGrayBorderColor opacity-${
          isDrawActive ? 65 : 100
        } rounded-md h-10 w-10`}
      />
    </View>
  );
};

export default PhotoEditActions;
