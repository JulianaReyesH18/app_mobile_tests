import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {MessageAttachment} from '@app/features/proposals/domain/entities/ProposalFeedbackMessage';
import {getLastExtension} from '@app/common/utils/mediaUtils';
import OrbidiText from '@app/common/components/OrbidiText';
import DocFileIcon from '@app/common/components/icons/DocFileIcon';
import XlsxFileIcon from '@app/common/components/icons/XlsxFileIcon';
import PptxFileIcon from '@app/common/components/icons/PptxFileIcon';
import PdfFileIcon from '@app/common/components/icons/PdfFileIcon';
import {Shadow} from 'react-native-shadow-2';
import FileUtils from '@app/common/utils/FileUtils';
import {ActivityIndicator} from 'react-native-paper';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {useTranslation} from 'react-i18next';
import tw from 'styles';

type AttachedFilesProps = {
  files: MessageAttachment[];
};

const extensionToIconMap: Record<string, React.ReactNode> = {
  doc: <DocFileIcon width={55} height={73} />,
  docx: <DocFileIcon width={55} height={73} />,
  pdf: <PdfFileIcon width={55} height={73} />,
  xlsx: <XlsxFileIcon width={55} height={73} />,
  xls: <XlsxFileIcon width={55} height={73} />,
  pptx: <PptxFileIcon width={55} height={73} />,
  ppt: <PptxFileIcon width={55} height={73} />,
};

const AttachedFiles = ({files}: AttachedFilesProps) => {
  const [fileOpen, setFileOpen] = React.useState(false);
  const {showAlert} = userGlobalAlertStore();
  const {t} = useTranslation();

  const onOpenFileError = (error: unknown) => {
    showAlert({
      showIcon: true,
      message: t('proposals.conversation.openFileError', {error}),
      type: 'error',
    });
  };

  const handleFilePress = (url: string) => {
    const filename = url.split('/').pop() || '';
    FileUtils.handleOpenFile(url, filename, onOpenFileError).then(() => {
      setFileOpen(false);
    });
  };

  return (
    <View style={tw`gap-2 mb-2`}>
      {files.map(file => {
        const fileExtension = getLastExtension(file.content) as string;
        const IconComponent = extensionToIconMap[fileExtension];

        return (
          <TouchableOpacity
            key={file.uuid}
            onPress={() => {
              if (fileOpen) return;
              setFileOpen(true);
              handleFilePress(file.content);
            }}>
            {fileOpen && (
              <View
                style={tw`absolute w-full h-full flex-row items-center justify-center z-2`}>
                <View style={tw`w-full h-full bg-gray opacity-40 rounded-lg`} />
                <ActivityIndicator
                  size="small"
                  color="#fff"
                  style={tw`absolute z-2`}
                />
              </View>
            )}
            <Shadow distance={1} startColor={'#03071214'} offset={[1, 1]}>
              <View
                style={[
                  tw` w-[268px] relative flex-row items-center rounded-lg px-3  border-4 border-white rounded-lg bg-white`,
                ]}>
                {IconComponent}
                <View style={tw`ml-3 -gap-1`}>
                  <View>
                    <OrbidiText
                      text={FileUtils.getAbbreviatedFilename(file.content, 6)}
                      style={tw`font-500 m-0 p-0 text-textSoft`}
                      numberOfLines={1}
                    />
                  </View>
                  <OrbidiText style={tw`font-400 text-textSoft`} />
                </View>
              </View>
            </Shadow>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default AttachedFiles;
