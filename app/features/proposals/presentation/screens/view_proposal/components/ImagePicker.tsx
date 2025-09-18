import {launchImageLibrary} from 'react-native-image-picker';
import {View, Image, TouchableOpacity} from 'react-native';
import {IconButton} from 'react-native-paper';
import {useTranslation} from 'react-i18next';
import React from 'react';

import {useProposalsStore} from '../../../stores/proposalStore';
import OrbidiText from '@app/common/components/OrbidiText';
import ProposalUtils from '@app/common/utils/ProposalUtils';
import tw from 'styles';

const ImagePicker = () => {
  const {t} = useTranslation();
  const {selectedProposalImageUpload, setSelectedProposalImageUpload} =
    useProposalsStore();

  const getImageUri = () => {
    return ProposalUtils.getImageUriBase64(selectedProposalImageUpload);
  };

  const handleChoosePhoto = () => {
    launchImageLibrary({mediaType: 'photo', includeBase64: true}, response => {
      if (!response.didCancel) {
        setSelectedProposalImageUpload(response.assets?.[0].base64 || '');
      }
    });
  };

  if (selectedProposalImageUpload) {
    return (
      <View
        style={tw`flex-row items-center justify-center w-full h-100 grow-0.5 m-0 `}>
        <Image
          source={{uri: getImageUri()}}
          style={tw`w-full h-full`}
          resizeMode="cover"
        />
        <TouchableOpacity
          onPress={handleChoosePhoto}
          style={tw`absolute bottom-0 right-4 bottom-4 border-2 border-lightGrayBorderColor bg-transparentBlack rounded-md px-2 py-1`}>
          <OrbidiText
            text="Cambiar Imagen"
            style={tw`text-white text-sm font-geistMedium`}
          />
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <TouchableOpacity
      style={tw`border-2 border-gray-light border-dashed rounded-lg p-4 items-center justify-center w-full h-100 grow-2`}
      onPress={handleChoosePhoto}>
      <View style={tw`flex-row items-center`}>
        <IconButton icon="cloud-upload-outline" size={28} onPress={() => {}} />
        <OrbidiText
          text={t('proposals.viewProposal.uploadImageButton')}
          style={tw`text-base text-textSoft font-geistMedium`}
        />
      </View>
      <OrbidiText
        text={t('proposals.viewProposal.uploadImage.previewCardCTADescription')}
        style={tw`text-sm text-gray font-geistRegular`}
      />
    </TouchableOpacity>
  );
};

export default ImagePicker;
