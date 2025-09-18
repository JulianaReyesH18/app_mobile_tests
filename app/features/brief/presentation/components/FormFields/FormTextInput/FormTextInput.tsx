import React, {useEffect} from 'react';
import {useFormContext} from 'react-hook-form';
import tw from 'styles';
import OrbidiTextInput from '@app/common/components/OrbidiTextInput';
import {TextBriefField} from '@app/features/brief/domain/entities/brief';
import {useBriefStore} from '@app/features/brief/presentation/stores/briefStore';
import {KeyboardTypeOptions} from 'react-native';
import {AutoCapitalizeOptions} from '@app/common/utils/KeyboardUtils';

interface FormTextInputProps {
  readonly onChange: (value: string) => void;
  readonly value: string;
  readonly field: TextBriefField;
  readonly keyboardType: KeyboardTypeOptions;
  readonly autocapitalize: AutoCapitalizeOptions;
}

export default function FormTextInput({
  onChange,
  value,
  field,
  keyboardType,
  autocapitalize,
}: FormTextInputProps) {
  const {briefSections} = useBriefStore();

  const findFieldInBriefSections = (fieldId: string) => {
    for (const section of briefSections) {
      for (const form of section.forms) {
        const foundField = form.fields.find(f => f.id === fieldId);
        if (foundField) return foundField;
      }
    }
    return undefined;
  };

  const dependsOnTriggerId = field.copy_source_trigger;
  const sourceValueFieldId = field.source_value_field_id;

  const {getValues} = useFormContext();
  const formTriggerValue = dependsOnTriggerId
    ? getValues(dependsOnTriggerId)
    : undefined;
  const formSourceFieldValue = sourceValueFieldId
    ? getValues(sourceValueFieldId)
    : undefined;

  const serverTriggerValue = dependsOnTriggerId
    ? findFieldInBriefSections(dependsOnTriggerId)?.value
    : undefined;
  const serverSourceFieldValue = sourceValueFieldId
    ? findFieldInBriefSections(sourceValueFieldId)?.value
    : undefined;

  const triggerValue = formTriggerValue ?? serverTriggerValue;
  const sourceFieldValue = formSourceFieldValue ?? serverSourceFieldValue;

  useEffect(() => {
    if (typeof triggerValue !== 'boolean') return;

    if (triggerValue) {
      onChange(sourceFieldValue);
    } else {
      onChange('');
    }
  }, [triggerValue, sourceFieldValue]);

  return (
    <OrbidiTextInput
      value={value}
      onChangeText={onChange}
      placeholder={field.placeholder}
      containerStyle={tw`bg-white`}
      textInputContentStyle={tw`text-black`}
      returnKeyType="done"
      keyboardType={keyboardType}
      autocapitalize={autocapitalize}
    />
  );
}
