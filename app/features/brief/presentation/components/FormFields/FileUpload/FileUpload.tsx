import React, {useEffect, useMemo} from 'react';
import {ScrollView, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import DownloadIcon from '@app/common/components/icons/DownloadIcon';
import {useBriefFileUpload} from '../../../hooks/useBriefFileUpload';
import {BriefBrandFilesValues} from '../../../../domain/entities/brief';
import FileUploadItem from './FileUploadItem';

interface FileUploadFormInputProps {
  serverFiles: BriefBrandFilesValues[];
  files: BriefBrandFilesValues[];
  onChange: (value: BriefBrandFilesValues[]) => void;
  isEnabled: boolean;
}

const FileUpload = ({
  serverFiles,
  files,
  onChange,
  isEnabled,
}: FileUploadFormInputProps) => {
  const {t} = useTranslation();

  const {
    chooseFile,
    clearBrandFiles,
    isNotEmpty,
    deleteBrandFile,
    enabledChooseFile,
  } = useBriefFileUpload({
    briefBrandFiles: files,
    onChange,
  });

  useEffect(() => {
    if (!isEnabled) {
      clearBrandFiles();
    }
    return () => {
      clearBrandFiles();
    };
  }, [isEnabled]);

  const filesToRender = useMemo(
    () => [...(files ?? []), ...(serverFiles ?? [])],
    [serverFiles, files],
  );

  if (!isEnabled) return null;

  return (
    <ScrollView
      contentInset={{bottom: 67}}
      contentContainerStyle={[
        tw`items-center flex-col-reverse`,
        {
          flexDirection: isNotEmpty ? 'column-reverse' : 'column',
          marginTop: isNotEmpty ? 0 : 8,
        },
      ]}
      showsVerticalScrollIndicator={false}>
      <TouchableOpacity
        onPress={chooseFile}
        disabled={!enabledChooseFile}
        style={[
          tw`w-full bg-white border border-dashed border-fileUpload-borderColor rounded-lg justify-center items-center`,
          {
            height: isNotEmpty ? 72 : 200,
            opacity: enabledChooseFile ? 1 : 0.6,
          },
        ]}>
        <View style={tw`flex-row items-center`}>
          <DownloadIcon />
          <OrbidiText
            style={tw`text-fileUpload-label text-[13px] ml-2`}
            text={t('brief.fileUpload.label')}
          />
        </View>
        {!isNotEmpty && (
          <OrbidiText
            style={tw`text-fileUpload-help text-[13px] mt-1`}
            text={t('brief.fileUpload.help')}
          />
        )}
      </TouchableOpacity>

      <View style={tw`mt-3`}>
        {filesToRender.map((item, index) => (
          <FileUploadItem
            key={`${index}-${item.name}`}
            index={index}
            file={item}
            onDelete={files.includes(item) ? deleteBrandFile : undefined}
          />
        ))}
      </View>
    </ScrollView>
  );
};

export default FileUpload;
