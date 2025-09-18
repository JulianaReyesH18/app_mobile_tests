import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {MessageAttachment} from '@app/features/proposals/domain/entities/ProposalFeedbackMessage';
import {screenHeight, screenWidth} from '@app/common/constants/deviceConstants';
import CloseIconOpacity from '@app/common/components/icons/CloseIconOpacity';
import tw from 'styles';

type AttachedImagesViewProps = {
  images: MessageAttachment[];
};

const AttachedImagesView = ({images}: AttachedImagesViewProps) => {
  const navigation = useNavigation();
  const [imageDimensions, setImageDimensions] = useState<{
    [key: string]: {width: number; height: number};
  }>({});

  useEffect(() => {
    images.forEach(image => {
      Image.getSize(image.content, (width, height) => {
        setImageDimensions(prev => ({
          ...prev,
          [image.content]: {width, height},
        }));
      });
    });
  }, [images]);
  const renderImageItem = ({item}: {item: MessageAttachment}) => {
    const dimensions = imageDimensions[item.content];

    if (!dimensions) {
      return null;
    }

    const aspectRatio = dimensions.width / dimensions.height;

    let imageHeight;
    if (aspectRatio > 1) {
      imageHeight = screenWidth / aspectRatio;
    } else {
      imageHeight = screenHeight * 0.6;
    }

    return (
      <View style={tw`mb-4`}>
        <Image
          source={{uri: item.content}}
          style={[tw`rounded-lg w-full h-[${imageHeight}px]`]}
          resizeMode="contain"
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={tw`flex-1`}>
      <View style={tw`items-end pr-4`}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <CloseIconOpacity />
        </TouchableOpacity>
      </View>

      <FlatList
        data={images}
        renderItem={renderImageItem}
        keyExtractor={item => item.uuid}
        contentContainerStyle={tw`pt-4`}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default AttachedImagesView;
