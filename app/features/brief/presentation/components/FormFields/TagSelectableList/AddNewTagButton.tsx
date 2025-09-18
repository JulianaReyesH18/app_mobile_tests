import React from 'react';
import {View} from 'react-native';
import {Dialog, Portal} from 'react-native-paper';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton from '@app/common/components/PrimaryButton';
import SafePressable from '@app/common/components/SafePressable';
import PlusIcon from '@app/common/components/icons/PlusIcon';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import TagOption from './TagOption';
import {Tag} from './TagSelectableList';

interface AddNewTagButtonProps {
  onConfirm: (tag: Tag) => void;
}
export default function AddNewTagButton({onConfirm}: AddNewTagButtonProps) {
  const {t} = useTranslation();
  const [openAddTagDialog, setOpenAddTagDialog] = React.useState(false);
  const [customTag, setCustomTag] = React.useState('');

  const disableConfirmAddTag = !customTag.trim();

  const handleOpenAddTagDialog = () => {
    setOpenAddTagDialog(true);
  };

  const handleCloseTagDialog = () => {
    setOpenAddTagDialog(false);
    setCustomTag('');
  };

  const handleConfirmAddTag = () => {
    onConfirm({
      id: customTag,
      label: customTag,
      value: customTag,
    });
    handleCloseTagDialog();
  };

  return (
    <>
      <TagOption
        label={t('brief.tagSelectableList.addNewTagButton.label')}
        isSelected={false}
        onPress={handleOpenAddTagDialog}
        startIcon={
          <PlusIcon
            width={20}
            height={20}
            fill={tw.color('textInputPlaceholderTextColor')}
          />
        }
        textStyle={tw`text-textInputPlaceholderTextColor`}
      />

      <Portal>
        <Dialog
          visible={openAddTagDialog}
          onDismiss={handleCloseTagDialog}
          style={tw`rounded-5 bg-white ios:mb-30`}>
          <Dialog.Content style={tw`px-4 pb-6`}>
            <View style={tw`min-w-full flex-row items-center justify-between`}>
              <OrbidiText
                text={t('brief.tagSelectableList.addNewTagButton.dialog.title')}
                style={tw`text-5 leading-8 h-8 font-geistMedium`}
              />
              <SafePressable
                style={tw`w-8 h-8 items-center justify-center`}
                onPress={handleCloseTagDialog}>
                <CloseIcon fill={'#000'} width={24} height={24} />
              </SafePressable>
            </View>

            <OrbidiTextInput
              containerStyle={tw`my-8`}
              onChangeText={setCustomTag}
              placeholder={t(
                'brief.tagSelectableList.addNewTagButton.dialog.placeholder',
              )}
              textInputContentStyle={tw`text-black`}
              placeholderTextColor={tw.color('unselectedDot')}
              autoFocus
              onSubmitEditing={handleConfirmAddTag}
            />

            <PrimaryButton
              text={t('brief.tagSelectableList.addNewTagButton.dialog.confirm')}
              onPress={handleConfirmAddTag}
              disabled={disableConfirmAddTag}
            />
          </Dialog.Content>
        </Dialog>
      </Portal>
    </>
  );
}
