import React, {useEffect, useState, useMemo} from 'react';
import {View, SafeAreaView, ActivityIndicator} from 'react-native';
import tw from 'styles';
import {useTranslation} from 'react-i18next';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import {DialogModal} from '@app/common/components/modals/dialogModal';
import OrbidiText from '@app/common/components/OrbidiText';
import {TouchableButton} from '@app/common/components/buttons/TouchableButton';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';

import CloseIcon from '@app/common/components/icons/CloseIcon';
import LocationIcon from '@app/common/components/icons/LocationIcon';
import GlobalIcon from '@app/common/components/icons/GlobalIcon';

import {useCompetitorsContext} from '@app/features/competitors/presentation/hooks/useCompetitorsContext';

const AddCompetitorsModals = () => {
  const {t} = useTranslation();
  const {
    setAddCompetitor,
    competitorUrl,
    setCompetitorUrl,
    onPressAddCompetitor,
    isAddingCompetitor,
  } = useCompetitorsContext();
  const [isCompanyUrl, setIsCompanyUrl] = useState<boolean | undefined>(
    undefined,
  );

  const {btnDisabled, btnBgColor} = useMemo(() => {
    return {
      btnDisabled: competitorUrl.length < 8 || isAddingCompetitor,
      btnBgColor:
        isAddingCompetitor || competitorUrl.length > 7
          ? 'formLabel-color'
          : 'inactiveGray',
    };
  }, [competitorUrl, isAddingCompetitor]);

  useEffect(() => {
    return () => {
      setCompetitorUrl('');
    };
  }, [setCompetitorUrl]);

  const onPressClose = () => {
    setIsCompanyUrl(undefined);
    setAddCompetitor(false);
    setCompetitorUrl('');
  };

  const renderHeader = (title: string) => {
    return (
      <View style={tw`flex-row justify-between mb-8`}>
        <OrbidiText text={title} style={tw`text-20px font-geistMedium`} />
        <TouchableButton onPress={onPressClose}>
          <CloseIcon fill={tw.color('black')} height={28} width={28} />
        </TouchableButton>
      </View>
    );
  };

  const renderTextInputInstructions = () => {
    if (btnDisabled) {
      if (isCompanyUrl) {
        return (
          <OrbidiText
            text={t('competitors.addCompetitors.copyAndPaste')}
            style={tw`mb-5 mt-3 text-textSoft`}
          />
        );
      }
      return (
        <View style={tw`mt-3 mb-8`}>
          <OrbidiText
            text={t('competitors.addCompetitors.googleSteps.step1')}
            style={tw`text-textSoft text-13px`}
          />
          <OrbidiText
            text={t('competitors.addCompetitors.googleSteps.step2')}
            style={tw`text-textSoft text-13px`}
          />
          <OrbidiText
            text={t('competitors.addCompetitors.googleSteps.step3')}
            style={tw`text-textSoft text-13px`}
          />
          <OrbidiText
            text={t('competitors.addCompetitors.googleSteps.step4')}
            style={tw`text-textSoft text-13px`}
          />
        </View>
      );
    }

    return (
      <OrbidiText
        text={
          isCompanyUrl
            ? t('competitors.addCompetitors.copyAndPaste')
            : t('competitors.addCompetitors.copyAndPasteGoogle')
        }
        style={tw`text-textSoft text-13px mb-5 mt-3`}
      />
    );
  };

  const renderTextInput = () => {
    return (
      <View style={tw`w-full bg-white p-5 rounded-5 mb-38`}>
        {renderHeader(
          isCompanyUrl
            ? t('competitors.addCompetitors.addLinkWebsite')
            : t('competitors.addCompetitors.addLinkGoogleMaps'),
        )}
        <OrbidiTextInput
          placeholder={t('competitors.addCompetitors.writeDirection')}
          textInputContentStyle={tw`bg-white px-0 border-none`}
          containerStyle={tw`border`}
          onChangeText={setCompetitorUrl}
          selectionColor={tw.color('textInputPlaceholderTextColor')}
          autoFocus
        />

        {renderTextInputInstructions()}

        <TouchableButton
          style={tw`flex-row justify-center items-center border-graySecondary border p-3 rounded-lg mb-3 bg-${btnBgColor}`}
          onPress={onPressAddCompetitor}
          disabled={btnDisabled}>
          {isAddingCompetitor ? (
            <ActivityIndicator />
          ) : (
            <OrbidiText
              text={t('competitors.addCompetitors.add')}
              style={tw`text-${
                btnDisabled ? 'unselectedDot' : 'white'
              } text-16px font-geistSemiBold`}
            />
          )}
        </TouchableButton>
      </View>
    );
  };

  const renderSelectBusinessType = () => {
    return (
      <View style={tw`w-full bg-white p-5 rounded-5`}>
        {renderHeader(t('competitors.addCompetitors.choiceBusinessType'))}

        <View style={tw`mb-5`}>
          <TouchableButton
            style={tw`flex-row items-center border-graySecondary border p-3 rounded-lg mb-3`}
            onPress={() => setIsCompanyUrl(false)}>
            <LocationIcon />
            <OrbidiText
              text={t('competitors.addCompetitors.fisico')}
              style={tw`ml-2`}
            />
          </TouchableButton>

          <TouchableButton
            style={tw`flex-row items-center border-graySecondary border p-3 rounded-lg mb-3`}
            onPress={() => setIsCompanyUrl(true)}>
            <GlobalIcon />
            <OrbidiText
              text={t('competitors.addCompetitors.online')}
              style={tw`ml-2`}
            />
          </TouchableButton>
        </View>

        <OrbidiText
          text={t('competitors.addCompetitors.description')}
          style={tw`text-center text-textSoft`}
        />
      </View>
    );
  };

  return (
    <SafeAreaView>
      <DialogModal>
        <KeyboardAwareScrollView
          style={tw`flex-1`}
          contentContainerStyle={tw`flex-1 justify-center items-center p-5`}>
          {isCompanyUrl === undefined
            ? renderSelectBusinessType()
            : renderTextInput()}
        </KeyboardAwareScrollView>
      </DialogModal>
    </SafeAreaView>
  );
};

export default AddCompetitorsModals;
