import {useFormContext} from 'react-hook-form';
import {useBriefStore} from '../../../stores/briefStore';

export function useFieldAddress({
  dependOn,
  copyValueFrom,
}: {
  dependOn: string;
  copyValueFrom: string;
}) {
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

  const {getValues} = useFormContext();

  const formTriggerValue = dependOn ? getValues(dependOn) : undefined;
  const formSourceFieldValue = copyValueFrom
    ? getValues(copyValueFrom)
    : undefined;

  const serverTriggerValue = dependOn
    ? findFieldInBriefSections(dependOn)?.value
    : undefined;
  const serverSourceFieldValue = copyValueFrom
    ? findFieldInBriefSections(copyValueFrom)?.value
    : undefined;

  const triggerValue = formTriggerValue ?? serverTriggerValue;
  const sourceFieldValue = formSourceFieldValue ?? serverSourceFieldValue;

  return {
    triggerValue,
    sourceFieldValue,
  };
}
