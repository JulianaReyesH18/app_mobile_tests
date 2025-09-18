import React, {useCallback} from 'react';
import {Image, View, Pressable} from 'react-native';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import TrashIcon from '@app/common/components/icons/TrashIcon';
import {ORBIDI_ISOTYTPE_URL_TRANSPARENT} from '@app/common/constants/appConstants';
import FileUtils from '@app/common/utils/FileUtils';
import {BriefBrandFilesValues} from '../../../../domain/entities/brief';

interface FileUploadItemProps {
  file: BriefBrandFilesValues;
  onDelete?: (index: number) => void;
  index: number;
}

const ImageCard = ({uri}: {uri?: string}) => {
  const validUri = uri?.trim() ? uri : ORBIDI_ISOTYTPE_URL_TRANSPARENT;
  return (
    <Image
      style={tw`h-14 w-14 rounded-lg`}
      source={{uri: validUri}}
      resizeMode="cover"
    />
  );
};

const FileMetaInfo = ({name, size}: {name: string; size: string}) => (
  <>
    <OrbidiText
      text={name}
      style={tw`font-geistMedium text-textSoft text-sm max-w-full`}
    />
    <OrbidiText
      text={size}
      style={tw`font-geistRegular text-textSoft text-[13px] max-w-full`}
    />
  </>
);

const FileUploadItem = ({file, onDelete, index}: FileUploadItemProps) => {
  const fileName = FileUtils.getAbbreviatedFilename(file.name);
  const fileSize = FileUtils.bytesForHuman(file.size);

  const renderRightActions = useCallback(
    () => (
      <Pressable
        onPress={() => onDelete?.(index)}
        accessibilityRole="button"
        accessibilityLabel="Eliminar archivo"
        style={({pressed}) =>
          tw.style(
            `justify-center items-center w-[30px] h-[72px] rounded-lg ml-2`,
            pressed && 'opacity-70',
          )
        }>
        <TrashIcon fill={tw.color('stateError')} />
      </Pressable>
    ),
    [onDelete, index],
  );

  return (
    <View
      style={tw`flex-row items-center bg-white h-[72px] mb-4 border border-fileUpload-list-border rounded-lg`}>
      <View style={tw`flex-row px-2 py-3`}>
        <View
          style={tw`p-2 bg-notificationCenter-item-imageBackground rounded-lg flex items-center justify-center my-auto w-[56px] h-[56px]`}>
          <ImageCard uri={file.url} />
        </View>
        <View style={tw`ml-2 mr-4 justify-center flex-1`}>
          <FileMetaInfo name={fileName} size={fileSize} />
        </View>
        {onDelete && renderRightActions()}
      </View>
    </View>
  );
};

export default FileUploadItem;
