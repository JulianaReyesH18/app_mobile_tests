import React, {useEffect, useLayoutEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {KeyboardAvoidingView, Platform, ScrollView, View} from 'react-native';
import {intersectionBy} from 'lodash';
import tw from 'styles';

import PrimaryButton from '@app/common/components/PrimaryButton';
import OrbidiText from '@app/common/components/OrbidiText';
import {useKeyboard} from '@app/common/hooks/useKeyboard';
import useAccessToken from '@app/common/hooks/useAccessToken';
import {userGlobalAlertStore} from '@app/common/stores/globalAlertStore';
import ProgressBar from './ProgressBar';
import {FormField} from './FormField';
import {useBriefForm} from '../hooks/useBriefForm';
import {useBriefFlow} from '../hooks/useBriefFlow';
import {BriefForm} from '../../domain/entities/brief';

import useBriefProgress from '../hooks/useBriefProgress';
import {useSaveBriefProgress} from '../hooks/useSaveBriefProgress';
import {FormProvider} from 'react-hook-form';
import LinearGradient from 'react-native-linear-gradient';
import {screenWidth} from '@app/common/constants/deviceConstants';

interface FormProps extends Omit<BriefForm, 'id'> {
  onNext: () => void;
  ctaLabel: string;
  onGoBack: () => void;
  sectionId: string;
  accountUuid: string;
  id: string;
}

const Form: React.FC<FormProps> = ({
  title,
  description,
  ctaLabel,
  onNext,
  onGoBack,
  fields,
  required,
  sectionId,
  accountUuid,
  id: formId,
  ...formRest
}) => {
  const {briefProgress} = useBriefProgress({type: 'unit'});
  const {isKeyboardVisible} = useKeyboard({});
  const {tokenString} = useAccessToken();
  const {currentForm} = useBriefFlow();
  const {showAlert} = userGlobalAlertStore();
  const {t} = useTranslation();
  const scrollViewRef = useRef<ScrollView>(null);
  const {scheduleSave, saveImmediately, isSavingImmediately} =
    useSaveBriefProgress();

  const formMethods = useBriefForm({
    form: {fields, required, title, id: formId, ...formRest},
  });

  const isValidForm = formMethods.formState.isValid;

  useLayoutEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({y: 0, animated: true});
    }
  }, [currentForm?.id, scrollViewRef]);

  const handleSubmit = () => {
    const onSubmit = async (data: Record<string, any>) => {
      const currentFields = currentForm?.fields ?? [];
      const dataEntries = Object.entries(data).map(([id, value]) => ({
        id,
        value: value ?? '',
      }));

      const currentFieldsData = intersectionBy(
        dataEntries,
        currentFields,
        'id',
      );

      await saveImmediately(
        {
          accountUuid: accountUuid,
          sectionId,
          formId,
          fields: currentFieldsData,
          accessToken: tokenString ?? '',
        },
        {
          onSuccess: () => {
            onNext();
          },
          onError: () => {
            showAlert({
              title: t('brief.errors.saving'),
              type: 'error',
            });
          },
        },
      );
    };

    formMethods.handleSubmit(onSubmit)();
  };

  const dirtyFields = formMethods.formState.dirtyFields;
  const control = formMethods.control;
  const errors = formMethods.formState.errors;
  const formValues = formMethods.watch();

  useEffect(() => {
    const hasValues = Object.values(formValues).some(value => value !== '');
    if (hasValues) {
      const currentFields = currentForm?.fields ?? [];
      const fieldsWithoutFiles = currentFields.filter(
        field => field.type !== 'file-input' && field.type !== 'audio',
      );

      const dataEntries = Object.entries(formValues).map(([id, value]) => ({
        id,
        value: value ?? '',
      }));

      const currentFieldsData = intersectionBy(
        dataEntries,
        fieldsWithoutFiles,
        'id',
      );

      scheduleSave({
        accountUuid: accountUuid,
        sectionId,
        formId,
        fields: currentFieldsData,
        accessToken: tokenString ?? '',
      });
    }
  }, [
    formValues,
    scheduleSave,
    accountUuid,
    sectionId,
    formId,
    tokenString,
    currentForm?.fields,
    dirtyFields,
  ]);

  const submitButton = (
    <>
      {!isKeyboardVisible && (
        <LinearGradient
          colors={['#F6F8FA26', '#F6F8FACC', '#ffffffff', '#F6F8FA26']}
          locations={[0, 0.2, 0.4, 1]}
          style={[
            tw`absolute bottom-0 left-0 right-0 w-[${screenWidth}px] gap-2 h-21`,
          ]}
        />
      )}
      <PrimaryButton
        text={ctaLabel}
        onPress={handleSubmit}
        containerStyle={tw`w-full mt-auto mb-3`}
        disabled={!isValidForm || isSavingImmediately}
      />
    </>
  );

  return (
    <KeyboardAvoidingView
      style={tw`flex-1`}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}>
      <FormProvider {...formMethods}>
        <View style={tw`flex-1 px-5 relative`}>
          <ProgressBar progress={briefProgress} onGoBack={onGoBack} />
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={tw`flex-grow ${
              !isKeyboardVisible ? 'pb-5' : ''
            }`}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            {title && (
              <OrbidiText
                style={tw`mb-4 text-2xl font-geistSemiBold leading-8 tracking-tight text-titlePrimary`}
                text={title}
              />
            )}
            {description && (
              <OrbidiText
                style={tw`mb-4 text-3.75 font-geistRegular leading-[22px] tracking-[0] text-textSoft`}
                text={description}
              />
            )}
            {fields.map(field => (
              <FormField
                key={field.id}
                field={field}
                control={control}
                error={!isValidForm ? errors[field.id]?.message : ''}
              />
            ))}

            {isKeyboardVisible && (
              <View style={tw`android:mb-4 mt-auto pt-5`}>{submitButton}</View>
            )}
          </ScrollView>

          {!isKeyboardVisible && submitButton}
        </View>
      </FormProvider>
    </KeyboardAvoidingView>
  );
};

export default Form;
