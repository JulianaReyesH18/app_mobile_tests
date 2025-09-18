import {View, TouchableOpacity, Modal} from 'react-native';
import React from 'react';
import {Divider} from 'react-native-paper';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import ImageFileIcon from '@app/common/components/icons/ImageFileIcon';
import FileIcon from '@app/common/components/icons/FileIcon';
import {useTranslation} from 'react-i18next';

interface ContextualMenuProps {
  visible: boolean;
  closeMenu: () => void;
  onAddImageVideo: () => void;
  onAddFile: () => void;
}
export default function ContextualMenu({
  visible,
  closeMenu,
  onAddImageVideo,
  onAddFile,
}: ContextualMenuProps) {
  const {t} = useTranslation();
  const handleItemPress = (callback: () => void) => {
    callback();
  };
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={() => closeMenu()}
      onDismiss={() => closeMenu()}>
      <TouchableOpacity
        style={tw`flex-1 h-full w-full absolute bottom-8 `}
        activeOpacity={1}
        onPress={() => {
          closeMenu();
        }}>
        <View style={tw`absolute bottom-8 left-5`}>
          <View
            style={tw`rounded-lg bg-white px-4 flex-1 self-start shadow-md `}>
            <TouchableOpacity
              style={tw`flex-row justify-between py-2.5`}
              onPress={() => handleItemPress(onAddImageVideo)}>
              <OrbidiText
                text={t('proposals.conversation.contextualMenu.addImageVideo')}
                style={tw`text-base mr-2`}
              />
              <ImageFileIcon />
            </TouchableOpacity>
            <Divider />
            <TouchableOpacity
              style={tw`flex-row justify-between py-2.5`}
              onPress={() => handleItemPress(onAddFile)}>
              <OrbidiText
                text={t('proposals.conversation.contextualMenu.addFile')}
                style={tw`text-base`}
              />
              <FileIcon />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}
