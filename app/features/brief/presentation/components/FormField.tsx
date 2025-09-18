import React from 'react';
import {View} from 'react-native';
import tw from 'styles';
import {
  Control,
  Controller,
  FieldError,
  FieldErrorsImpl,
  Merge,
} from 'react-hook-form';
import {Divider} from 'react-native-paper';
import OrbidiText from '@app/common/components/OrbidiText';
import TextAreaFormInput from '@app/features/digitalIdentity/presentation/screens/digitalIdentity/components/TextAreaFormInput';
import TagSelectableList, {
  Tag,
} from './FormFields/TagSelectableList/TagSelectableList';
import KeyboardUtils from '@app/common/utils/KeyboardUtils';
import {
  BriefField,
  BriefValue,
  BriefColorPickerValues,
  BriefBrandFilesValues,
  AudioBriefFieldValue,
} from '../../domain/entities/brief';
import {useFieldDependencies} from '../hooks/useFieldDependencies';
import RadioButtonGroup from './FormFields/RadioButton/RadioButtonGroup';
import ColorPicker from './FormFields/ColorPicker/ColorPicker';
import FileUpload from './FormFields/FileUpload/FileUpload';
import Toggle from './FormFields/Toggle/Toggle';
import FormAudioInput from './FormFields/AudioInput/FormAudioInput';
import SelectInput from './FormFields/Select/SelectInput';
import IconText from './FormFields/IconText/IconText';
import FormTextInput from './FormFields/FormTextInput/FormTextInput';
import AddressInput from './FormFields/AddressInput/AddressInput';

const TEXTAREA_MAX_LENGTH = 800;

type ControllerFieldProps<T extends BriefValue> = {
  field: {
    onChange: (value: T) => void;
    value: T;
  };
};

interface FormFieldProps {
  field: BriefField;
  control: Control<any>;
  error?: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>>;
}

export const FormField: React.FC<FormFieldProps> = ({
  field,
  control,
  error,
}) => {
  const {isEnabled} = useFieldDependencies(control, field?.depends_on);
  const floatLeft = field.type === 'toggle';

  const renderField = () => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<string>) => (
              <FormTextInput
                field={field}
                onChange={onChange}
                value={value}
                keyboardType={KeyboardUtils.getPhonePad(field.type)}
                autocapitalize={KeyboardUtils.getAutoCapitalize(field.type)}
              />
            )}
          />
        );
      case 'textarea':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<string>) => {
              const fieldHeight = field.style_config?.includes('full-height')
                ? 'h-[87%] min-h-[400px]'
                : '';
              return (
                <TextAreaFormInput
                  key={field.id}
                  value={value as string}
                  onPress={() => {}}
                  disabled={false}
                  onChange={onChange}
                  maxLength={TEXTAREA_MAX_LENGTH}
                  textInputContentStyle={tw`pb-4 pt-3 text-black`}
                  containerTextInputStyle={tw`mt-2 rounded-4 border bg-white ${fieldHeight}`}
                  placeholder={field.placeholder}
                />
              );
            }}
          />
        );
      case 'color-list-picker':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<BriefColorPickerValues[]>) => (
              <ColorPicker
                colors={value ?? field.options}
                onChange={onChange}
              />
            )}
          />
        );
      case 'toggle':
        return (
          <Controller
            control={control}
            name={field.id}
            defaultValue={field.value}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<boolean>) => (
              <Toggle value={value} onChange={onChange} />
            )}
          />
        );
      case 'file-input':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<BriefBrandFilesValues[]>) => (
              <FileUpload
                serverFiles={field.value ?? []}
                files={value ?? []}
                onChange={onChange}
                isEnabled={isEnabled}
              />
            )}
          />
        );
      case 'dropdown':
      case 'select':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<string>) => (
              <SelectInput
                isGrouped={field.is_grouped ?? false}
                options={field.options}
                onChange={onChange}
                value={value}
                placeholder={field.placeholder}
                source_value_field_id={field.source_value_field_id}
              />
            )}
          />
        );
      case 'radiogroup':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<string | string[]>) => (
              <RadioButtonGroup
                listType="flat"
                value={value}
                onChange={onChange}
                mode={field.mode}
                min={field.min}
                max={field.max}
                options={field.options.map(option => ({
                  ...option,
                  span: option.span as 1 | 2,
                  coverImage: option.cover,
                }))}
              />
            )}
          />
        );
      case 'radiogrid':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<string | string[]>) => (
              <RadioButtonGroup
                listType="cover"
                value={value}
                onChange={onChange}
                mode={field.mode}
                min={field.min}
                max={field.max}
                options={field.options.map(option => ({
                  ...option,
                  span: option.span as 1 | 2,
                  coverImage: option.cover,
                }))}
              />
            )}
          />
        );
      case 'tags-input':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<Tag[]>) => {
              if (value === undefined) {
                return null;
              }

              return (
                <TagSelectableList
                  tags={field?.options}
                  selectedTags={value}
                  onChangeTags={onChange}
                />
              );
            }}
          />
        );
      case 'audio':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<[AudioBriefFieldValue]>) => (
              <FormAudioInput
                label={field.label}
                name={field.id}
                control={control}
                onChange={onChange}
                value={value}
              />
            )}
          />
        );
      case 'icon-text':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<string>) => (
              <IconText
                label={field.label}
                icon={field.icon}
                name={field.id}
                control={control}
                onChangeText={onChange}
                value={value}
                placeholder={field.placeholder}
                isEnabled={isEnabled}
                helpText={field.help_text}
                containerStyle={tw`bg-white min-h-12`}
              />
            )}
          />
        );
      case 'address':
        return (
          <Controller
            control={control}
            name={field.id}
            render={({
              field: {onChange, value},
            }: ControllerFieldProps<string>) => (
              <AddressInput
                onChange={onChange}
                value={value}
                placeholder={field.placeholder}
                dependOn={field.copy_source_trigger}
                copyValueFrom={field.source_value_field_id}
                options_type={field.options_type}
              />
            )}
          />
        );

      default:
        return null;
    }
  };

  const shouldRenderBottomDivider =
    field.style_config?.includes('bottom-divider');

  return (
    <View style={tw`mb-2`}>
      <View
        style={{
          flexDirection: floatLeft ? 'row' : 'column',
          justifyContent: floatLeft ? 'space-between' : 'flex-start',
        }}>
        {field.type !== 'audio' && field.label && (
          <OrbidiText
            text={field.label}
            style={tw`mb-1 text-formLabel-color font-geistMedium`}
          />
        )}
        {renderField()}
      </View>
      {shouldRenderBottomDivider && <Divider style={tw`mt-4 mb-5`} />}

      {error && (
        <OrbidiText style={tw`mt-2 text-stateError`} text={error.toString()} />
      )}
    </View>
  );
};
