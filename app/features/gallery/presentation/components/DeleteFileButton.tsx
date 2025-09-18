import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Dialog, Portal} from 'react-native-paper';
import tw from 'styles';
import DeleteIcon from '@app/common/components/icons/DeleteIcon';
import SafePressable from '@app/common/components/SafePressable';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import OrbidiText from '@app/common/components/OrbidiText';
import PrimaryButton, {ButtonType} from '@app/common/components/PrimaryButton';

interface DeleteFileButtonProps {
  loading?: boolean;
  openDialog: boolean;
  setOpenDialog: (open: boolean) => void;
  onConfirm?: () => void;
}

export default function DeleteFileButton({
  loading = false,
  openDialog,
  setOpenDialog,
  onConfirm,
}: Readonly<DeleteFileButtonProps>) {
  const {t} = useTranslation();
  const showDialog = () => setOpenDialog(true);
  const hideDialog = () => setOpenDialog(false);

  const handleConfirm = () => {
    onConfirm?.();
  };

  return (
    <>
      <SafePressable
        style={tw`items-center justify-center w-8 h-8`}
        onPress={showDialog}>
        <DeleteIcon />
      </SafePressable>
      <Portal>
        <Dialog
          visible={openDialog}
          onDismiss={hideDialog}
          style={tw`rounded-5 bg-white`}>
          <Dialog.Content>
            <View style={tw`min-w-full flex-row items-center justify-between `}>
              <OrbidiText
                text={t('gallery.delete.title')}
                style={tw`text-5 leading-8 h-8 font-geistMedium`}
              />
              <SafePressable
                style={tw`w-8 h-8 items-center justify-center`}
                onPress={hideDialog}>
                <CloseIcon fill={'#000'} width={24} height={24} />
              </SafePressable>
            </View>
            <OrbidiText
              text={t('gallery.delete.message')}
              style={tw`text-3.5 text-textSoft mt-6`}
              numberOfLines={2}
            />
            <PrimaryButton
              containerStyle={tw`mt-8 mb-3`}
              text={t('gallery.delete.confirm')}
              onPress={handleConfirm}
              type={ButtonType.DANGER}
              loading={loading}
              disabled={loading}
            />
            <PrimaryButton
              text={t('gallery.delete.cancel')}
              onPress={hideDialog}
              isSecondary
            />
          </Dialog.Content>
        </Dialog>
      </Portal>
    </>
  );
}
