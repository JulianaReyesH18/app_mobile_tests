import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import FilterIcon from '@app/common/components/icons/FilterIcon';
import SearchIcon from '@app/common/components/icons/SearchIcon';
import {Pressable, Text, View} from 'react-native';
import tw from 'styles';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import CloseIcon from '@app/common/components/icons/CloseIcon';
import {useTranslation} from 'react-i18next';
import CommentCheckIcon from '@app/common/components/icons/CommentCheckIcon';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {
  SocialFilterBy,
  useInboxPlatformStore,
} from '@app/features/inbox/presentation/stores/InboxPlatformStore';
import PrimaryButton from '@app/common/components/PrimaryButton';
import MessagesFill from '@app/common/components/icons/MessagesFillIcon';
import SafePressable from '@app/common/components/SafePressable';

const SocialActionsButton = () => {
  const {t} = useTranslation();
  const {setCurrentFilterBy, currentFilterBy} = useInboxPlatformStore();
  const [filterByAction, setFilterByAction] = useState<SocialFilterBy>(
    SocialFilterBy.ALL,
  );

  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ['30%', '30%'], []);
  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const filterByList = [
    {
      name: t('inbox.filter.notAnswered'),
      key: SocialFilterBy.NOT_ANSWERED,
      icon: <MessagesFill height={20} width={20} />,
      action: () => setFilterByAction(SocialFilterBy.NOT_ANSWERED),
    },
    {
      name: t('inbox.filter.all'),
      key: SocialFilterBy.ALL,
      icon: <CommentCheckIcon height={20} width={20} viewBox="-2 -2 24 24" />,
      action: () => setFilterByAction(SocialFilterBy.ALL),
    },
  ];

  const handleCloseModal = () => {
    bottomSheetModalRef.current?.close();
    setFilterByAction(currentFilterBy as SocialFilterBy);
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        onPress={handleCloseModal}
        disappearsOnIndex={-1}
        appearsOnIndex={1}
        opacity={0.6}
        snapPoints={snapPoints}
      />
    ),
    [],
  );

  const handleSetFilter = (filterBy: SocialFilterBy) => {
    setCurrentFilterBy(filterBy);
    handleCloseModal();
  };

  useEffect(() => {
    setFilterByAction(currentFilterBy);
  }, [currentFilterBy]);

  return (
    <>
      <View style={tw`flex-row bg-white`}>
        <SafePressable
          style={tw`flex justify-center items-center`}
          onPress={() => () => {}}>
          <SearchIcon
            height={20}
            width={20}
            viewBox="0 0 20 20"
            fill={'#9CA3AF'}
            style={tw``}
          />
        </SafePressable>
        <SafePressable
          style={tw`flex justify-center items-center`}
          onPress={() => handlePresentModalPress()}>
          <FilterIcon
            height={20}
            width={20}
            style={tw`flex justify-center text-center items-center `}
          />
        </SafePressable>
      </View>
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={1}
        snapPoints={snapPoints}
        backdropComponent={renderBackdrop}>
        <BottomSheetView>
          <View style={tw`rounded-t-3xl`}>
            <View
              style={tw`flex-row justify-between items-center gap-4 border-b border-tagNeutralBorder pb-3 px-8`}>
              <View style={tw`flex-row justify-center items-center gap-2`}>
                <FilterIcon
                  height={20}
                  width={20}
                  style={tw`flex justify-center text-center items-center`}
                />
                <Text style={tw`text-4 font-geistMedium text-darkBackground`}>
                  {t('inbox.filter.filterBy')}
                </Text>
              </View>
              <Pressable
                style={tw`h-10.5 w-10.5 justify-center items-center`}
                onPress={handleCloseModal}>
                <CloseIcon />
              </Pressable>
            </View>

            <View style={tw`flex-col gap-4 px-8 py-6.5`}>
              <View style={tw`flex-row items-center gap-4`}>
                {filterByList.map(filter => (
                  <View
                    key={filter.key}
                    style={tw`justify-center items-center`}>
                    <TouchableOpacity
                      key={filter.key}
                      style={tw`bg-white
                          shadow-md
                          ${
                            filterByAction === filter.key
                              ? 'border-2 border-filterFilterSelected  rounded-3 p-0.5'
                              : 'border-2 rounded-3 p-0.5 border-white border-tagNeutralBorder'
                          }
                          `}
                      onPress={filter.action}>
                      <View
                        style={tw`p-3.5 w-10 h-10 border  rounded-2 justify-center items-center
                            ${
                              filterByAction !== filter.key
                                ? 'border-white'
                                : 'border-tagNeutralBorder'
                            }
                          `}>
                        {filter.icon}
                      </View>
                    </TouchableOpacity>
                    <Text
                      style={tw`text-3 font-geistRegular text-darkBackground leading-4 pt-1`}>
                      {filter.name}
                    </Text>
                  </View>
                ))}
              </View>
              <PrimaryButton
                text={t('inbox.filter.button')}
                onPress={() => handleSetFilter(filterByAction)}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </>
  );
};

export {SocialActionsButton};
