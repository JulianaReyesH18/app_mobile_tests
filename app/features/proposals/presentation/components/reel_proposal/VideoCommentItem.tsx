import TrashAltIcon from '@app/common/components/icons/TrashAltIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';
import {TextInput} from 'react-native-paper';
import tw from 'styles';
import {markerType, useReelProposalStore} from '../../stores/reelProposalStore';

type VideoCommentItemProps = {
  marker: markerType;
  index: number;
};

export const VideoCommentItem = ({marker, index}: VideoCommentItemProps) => {
  const {removeMarker, updateMarkerContent} = useReelProposalStore();
  const {t} = useTranslation();

  const handleRemoveMarker = () => {
    removeMarker(marker.id);
  };

  const handleOnChange = (text: string) => {
    updateMarkerContent(marker.id, text);
  };

  const startSecond = marker.start_second.toString();
  const timeInMinuteSecond =
    DateTimeUtils.secondsToMinuteSecondFormat(startSecond);

  return (
    <View style={tw`flex ${index !== 0 ? 'mt-2' : 'mt-0'}`}>
      <OrbidiText
        text={timeInMinuteSecond}
        style={tw`text-sm ml-2 font-geistMedium`}
      />
      <View style={tw`flex-row`}>
        <TextInput
          mode="outlined"
          placeholder={t('proposals.changeProposal.writeHerePlaceholder')}
          style={tw`bg-textInputBackground mt-2 py-2 flex-1 mr-4`}
          contentStyle={tw`font-geistRegular`}
          outlineStyle={tw`border-2 rounded-md`}
          outlineColor="#E3E5E7"
          theme={{roundness: 6}}
          activeOutlineColor="#3B82F6"
          keyboardType="default"
          dense={true}
          value={marker.content}
          onChange={e => handleOnChange(e.nativeEvent.text)}
          multiline={true}
        />
        <TouchableWithoutFeedback onPress={handleRemoveMarker} style={tw`mt-4`}>
          <TrashAltIcon />
        </TouchableWithoutFeedback>
      </View>
    </View>
  );
};
