import React, {useState} from 'react';
import tw from 'styles';
import {Keyboard, View, Text} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useTranslation} from 'react-i18next';
import {Trans} from 'react-i18next';

import TrashIcon from '@common/components/icons/TrashIcon';
import {TouchableButton} from '@common/components/buttons/TouchableButton';
import {DialogModal} from '@common/components/modals/dialogModal';
import OrbidiText from '@app/common/components/OrbidiText';

interface DeleteBusinessButtonProps {
  name: string;
  onDelete: () => void;
}

const DeleteBusinessButton = ({name, onDelete}: DeleteBusinessButtonProps) => {
  const {t} = useTranslation();
  const [deletePressed, setDeletePressed] = useState(false);

  const onPressDelete = () => {
    Keyboard.dismiss();
    setDeletePressed(true);
  };

  const onPressCancel = () => {
    setDeletePressed(false);
  };

  const onPressConfirmDelete = () => {
    onDelete();
  };

  return (
    <>
      {deletePressed && (
        <DialogModal>
          <View style={tw`flex-1 justify-center items-center p-3`}>
            <View style={tw`bg-white p-5 rounded-5`}>
              <OrbidiText
                text={t('competitors.dialogModal.title')}
                style={tw`text-18px font-geistSemiBold mb-3`}
              />
              <OrbidiText>
                <Trans
                  i18nKey={'competitors.dialogModal.message'}
                  values={{name}}
                  components={{bold: <Text style={tw`font-bold`} />}}
                />
              </OrbidiText>
              <View style={tw`flex-row mt-8`}>
                <TouchableButton
                  style={tw`flex-1 border-graySecondary border p-2 items-center rounded-1`}
                  onPress={onPressCancel}>
                  <OrbidiText
                    text={t('competitors.dialogModal.cancel')}
                    style={tw`text-16px text-formLabel-color`}
                  />
                </TouchableButton>
                <View style={tw`w-5`} />
                <TouchableButton
                  style={tw`flex-1 border-graySecondary border p-2 items-center rounded-1`}
                  onPress={onPressConfirmDelete}>
                  <LinearGradient
                    colors={[
                      `${tw.color('tagRedIcon')}`,
                      `${tw.color('linearRed')}`,
                    ]}
                    style={tw`absolute inset-0 flex-1 rounded z-0 rounded-1`}
                    start={{x: 0, y: 1}}
                    end={{x: 0, y: 0.1}}
                  />
                  <OrbidiText
                    text={t('competitors.dialogModal.confirm')}
                    style={tw`text-white text-16px`}
                  />
                </TouchableButton>
              </View>
            </View>
          </View>
        </DialogModal>
      )}
      <TouchableButton
        style={tw`border-redDanger border rounded-full p-2 mr-2`}
        onPress={onPressDelete}>
        <TrashIcon fill={tw.color('redDanger')} />
      </TouchableButton>
    </>
  );
};

export {DeleteBusinessButton};
