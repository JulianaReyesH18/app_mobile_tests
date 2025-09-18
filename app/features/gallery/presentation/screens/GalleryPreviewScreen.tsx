import {useState} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {PaperProvider} from 'react-native-paper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import tw from 'styles';
import useDeleteGalleryFiles from '@app/features/gallery/presentation/hook/useDeleteGalleryFiles';
import AppBar from '@app/common/components/AppBar';
import {useNavigation} from '@react-navigation/native';
import {StackNavigation} from '@app/common/navigation/types';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import {GalleryFile} from '../../domain/entities/GalleryEntities';
import GalleryPreview from '../components/GalleryPreview';
import DeleteFileButton from '../components/DeleteFileButton';
import CheckCircleOutlineIcon from '../../../../common/components/icons/CheckCircleOutlineIcon';

type GalleryPreviewScreenProps = {
  route: {
    params: {
      file: GalleryFile;
    };
  };
};

const ADJUST_ANDROID_BOTTOM = 16;

export default function GalleryPreviewScreen({
  route,
}: GalleryPreviewScreenProps) {
  const file = route.params.file;
  const {t} = useTranslation();
  const {top, bottom} = useSafeAreaInsets();
  const {goBack} = useNavigation<StackNavigation>();
  const [openDialog, setOpenDialog] = useState(false);
  const {deleteGalleryFileById, isPending} = useDeleteGalleryFiles();
  const {showAlert} = userGlobalAlertStore();

  const handleConfirmDelete = () => {
    deleteGalleryFileById(file.uuid, {
      onSuccess: () => {
        showAlert({
          message: t('gallery.validations.deleteFileSuccess'),
          type: 'success',
          showIcon: true,
          iconSource: (
            <CheckCircleOutlineIcon
              width={20}
              height={20}
              color={tw.color('successPrimary')}
            />
          ),
        });
        setOpenDialog(false);
        goBack();
      },
      onError: () => {
        showAlert({
          message: t('gallery.validations.deleteFileError'),
          type: 'error',
        });
      },
    });
  };

  return (
    <View style={tw`pt-[${top}px] flex-1 bg-white`}>
      <PaperProvider>
        <AppBar
          title={t('gallery.preview.title')}
          showOrbidiIsotype={false}
          titleWeight="geistSemiBold"
          backgroundColor="white"
          actionComponent={
            <View style={tw`items-center justify-center`}>
              <DeleteFileButton
                loading={isPending}
                openDialog={openDialog}
                setOpenDialog={setOpenDialog}
                onConfirm={handleConfirmDelete}
              />
            </View>
          }
        />
        <View
          style={tw`flex-1 pt-6 bg-background rounded-7.5 px-6 ios:pb-[${bottom}px] android:pb-[${
            bottom + ADJUST_ANDROID_BOTTOM
          }px]`}>
          <GalleryPreview file={file} />
        </View>
      </PaperProvider>
    </View>
  );
}
