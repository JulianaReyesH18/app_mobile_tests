import React, {useCallback, useRef, useState, useEffect, useMemo} from 'react';
import {View, ScrollView} from 'react-native';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import tw from 'styles';
import OrbidiText from '@app/common/components/OrbidiText';
import {OrbidiBottomSheetTextInput} from '@app/common/components/OrbidiBottomSheetTextInput';
import PrimaryButton from '@app/common/components/PrimaryButton';
import {useKeyboard} from '@app/common/hooks/useKeyboard';
import {useSubmitClientFeedback} from '../hook/useSubmitClientFeedback';
import {RatingScale} from './RatingScale';
import {useCheckClientFeedback} from '@app/features/clientFeedback/hook/useCheckClientFeedback.ts';
import {useEventTrack} from '@app/common/hooks/useEventTrack.ts';

const MAX_FEEDBACK_LENGTH = 500;

export const ClientFeedback = () => {
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState<number | null>(null);
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const scrollViewRef = useRef<ScrollView>(null);
  const insets = useSafeAreaInsets();
  const {isKeyboardVisible} = useKeyboard({});
  const {t} = useTranslation();
  const {submitFeedback, isSubmitting} = useSubmitClientFeedback();
  const {showClientFeedback, shownType} = useCheckClientFeedback();
  const {trackEvent} = useEventTrack();

  const snapPoints = useMemo(() => {
    return ['75%', '72%'];
  }, []);

  useEffect(() => {
    if (isKeyboardVisible && scrollViewRef.current) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({animated: true});
      }, 300);
    }
  }, [isKeyboardVisible]);

  useEffect(() => {
    trackEvent('clientFeedback.modalShownType', {
      type: shownType,
    });
  }, [shownType]);

  const handleClose = useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);

  const handleSubmit = useCallback(() => {
    if (!rating) return;

    submitFeedback(rating, feedback, () => {
      trackEvent('clientFeedback.response', {
        score: rating,
        type: shownType,
        comment: feedback,
      });
      handleClose();
    });
  }, [feedback, rating, submitFeedback, handleClose, shownType]);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        pointerEvents="none"
        opacity={0.6}
        pressBehavior={false}
      />
    ),
    [],
  );

  useEffect(() => {
    if (!showClientFeedback) return;
    bottomSheetModalRef.current?.present();
  }, [showClientFeedback]);

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={0}
      enableDynamicSizing={false}
      snapPoints={snapPoints}
      backdropComponent={renderBackdrop}
      handleComponent={null}
      keyboardBlurBehavior="restore"
      enableDismissOnClose={false}
      android_keyboardInputMode="adjustResize"
      enableContentPanningGesture={false}
      enableHandlePanningGesture={false}
      topInset={insets.top}>
      <BottomSheetView>
        <View style={tw`pt-6 px-5`}>
          <OrbidiText
            style={tw`text-titlePrimary text-[22px] font-geistBold mb-4`}
            text={t('clientFeedback.title')}
          />
        </View>

        <BottomSheetScrollView
          ref={scrollViewRef}
          style={tw`px-5 android:pb-4 ${
            isKeyboardVisible ? 'android:mb-15 ios:mb-12' : ''
          }`}>
          <RatingScale rating={rating} onRatingChange={setRating} />

          <View style={tw`mb-4`}>
            <OrbidiText
              style={tw`text-base font-geistMedium leading-5 mb-4`}
              text={t('clientFeedback.moreInfoLabel')}
            />
            <OrbidiBottomSheetTextInput
              onChangeText={setFeedback}
              placeholder={t('clientFeedback.placeholder')}
              multiline
              maxLength={MAX_FEEDBACK_LENGTH}
              containerStyle={tw`bg-white rounded-2xl py-3 px-3`}
              style={[
                tw`flex-1 text-base text-black min-h-28 max-h-[200px] rounded-2xl p-0`,
                {textAlignVertical: 'top'},
              ]}
            />

            <OrbidiText style={tw`text-sm text-textSoft text-right mt-2`}>
              {feedback?.length || 0}/{MAX_FEEDBACK_LENGTH}
            </OrbidiText>
          </View>

          <PrimaryButton
            text={t('clientFeedback.submitButton')}
            onPress={handleSubmit}
            disabled={!rating || isSubmitting}
            loading={isSubmitting}
            containerStyle={tw`w-full mb-6 mt-4`}
          />
        </BottomSheetScrollView>
      </BottomSheetView>
    </BottomSheetModal>
  );
};
