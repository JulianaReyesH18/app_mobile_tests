import {useForm} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  BriefForm,
  BriefField,
  RadioBriefField,
  ColorPickerBriefField,
  FileInputBriefField,
  TagsInputBriefField,
} from '../../domain/entities/brief';
import {useTranslation} from 'react-i18next';
import {isEmpty} from 'lodash';
import {TFunction} from 'i18next';

interface UseBriefFormProps {
  form: BriefForm;
}

type FormValues = Record<string, any>;

type ValidationRule = {
  expression: RegExp;
  message: string;
};

const ruleMap: Record<string, (t: TFunction) => ValidationRule> = {
  is_valid_website: t => ({
    expression:
      /^(https?:\/\/)?(www\.)?(?!www(\.|$))([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/i,
    message: t('brief.errors.website'),
  }),
};

const withRequired = <T extends yup.Schema<any>>(
  schema: T,
  required: boolean,
  message: string,
): T => (required ? schema.required(message) : schema.notRequired());

const applyValidationRules = (
  schema: yup.StringSchema,
  rules: ValidationRule[],
): yup.StringSchema =>
  rules.reduce(
    (acc, {expression, message}) => acc.matches(expression, message),
    schema,
  );

const withDependsOn = (
  schema: yup.Schema,
  dependsOnIds: string[],
  message: string,
): yup.Schema => {
  return dependsOnIds.length
    ? yup.mixed().when(dependsOnIds, (values: any[], s) => {
        const allTruthy = values.every(Boolean);
        return allTruthy ? schema : s.required(message);
      })
    : schema;
};

const getTextSchema = (
  required: boolean,
  rules: ValidationRule[],
  t: TFunction,
) =>
  applyValidationRules(
    withRequired(yup.string(), required, t('brief.errors.required')),
    rules,
  );

const getEmailSchema = (required: boolean, t: TFunction) =>
  withRequired(
    yup.string().email(t('brief.errors.email')),
    required,
    t('brief.errors.required'),
  );

const getPhoneSchema = (required: boolean, t: TFunction) =>
  withRequired(
    yup.string().matches(/^\+?[1-9]\d{7,14}$/, t('brief.errors.phone')),
    required,
    t('brief.errors.required'),
  );

const getDropdownSchema = (required: boolean, t: TFunction) =>
  withRequired(yup.string(), required, t('brief.errors.selectOne'));

const getRadioGroupSchema = (
  field: RadioBriefField,
  required: boolean,
  t: TFunction,
) => {
  if (field.mode === 'single-select') {
    return withRequired(yup.string(), required, t('brief.errors.selectOne'));
  }

  if (required) {
    return yup
      .array()
      .min(
        field.min ?? 1,
        t('brief.errors.selectAtLeastOptions', {count: field.min}),
      );
  }

  return yup.array();
};

const getTagsInputSchema = (
  field: TagsInputBriefField,
  required: boolean,
  t: TFunction,
) =>
  (required
    ? yup
        .array()
        .min(
          field?.min ?? 1,
          t('brief.errors.selectAtLeastOptions', {count: field?.min}),
        )
    : yup.array()
  ).of(yup.object());

const getColorListPickerSchema = (
  field: ColorPickerBriefField,
  required: boolean,
  t: TFunction,
) => {
  const min = field.min ?? 3;
  return required
    ? yup
        .array()
        .of(
          yup.object({
            id: yup.string().required(),
            value: yup.string().nullable(),
          }),
        )
        .test(
          'at-least-min-colors',
          t('brief.errors.selectAtLeastThreeColors', {count: min}),
          list => (list ?? []).filter(c => c.value !== '').length >= min,
        )
    : yup.array().of(yup.object());
};

const getFileInputSchema = (
  field: FileInputBriefField,
  required: boolean,
  t: TFunction,
  dependsOnIds: string[],
) => {
  const min = field.min ?? 1;
  const baseSchema = withRequired(
    yup.array(),
    required,
    t('brief.errors.selectAtLeastOneFile'),
  ).min(min, t('brief.errors.selectAtLeastOneFile'));

  return dependsOnIds.length
    ? yup
        .array()
        .when(dependsOnIds, (values: string[]) =>
          values.every(Boolean) ? baseSchema : yup.array(),
        )
    : baseSchema;
};

const getAudioSchema = (required: boolean, t: TFunction) =>
  required
    ? yup.mixed().test('is-valid-audio', t('brief.audio.error'), value => {
        if (typeof value === 'string') {
          return value.startsWith('http');
        }
        if (typeof value === 'object' && value !== null) {
          try {
            yup
              .array()
              .of(
                yup.object({
                  name: yup.string().required(),
                  extension: yup.string().required(),
                  path: yup.string().required(),
                }),
              )
              .validateSync(value);
            return true;
          } catch {
            return false;
          }
        }
        return false;
      })
    : yup.mixed().notRequired();

const getIconTextSchema = (
  required: boolean,
  rules: ValidationRule[],
  dependsOnIds: string[],
  t: TFunction,
) =>
  withDependsOn(
    applyValidationRules(
      withRequired(yup.string(), required, t('brief.errors.required')),
      rules,
    ),
    dependsOnIds,
    t('brief.errors.required'),
  );

const createBaseSchema = (
  field: BriefField,
  required: boolean,
  t: TFunction,
  rules: ValidationRule[],
  dependsOnIds: string[],
): yup.Schema<any> => {
  switch (field.type) {
    case 'text':
    case 'textarea':
    case 'address':
      return getTextSchema(required, rules, t);
    case 'email':
      return getEmailSchema(required, t);
    case 'tel':
      return getPhoneSchema(required, t);
    case 'icon-text':
      return getIconTextSchema(required, rules, dependsOnIds, t);
    case 'dropdown':
    case 'select':
      return getDropdownSchema(required, t);
    case 'radiogroup':
    case 'radiogrid':
      return getRadioGroupSchema(field, required, t);
    case 'tags-input':
      return getTagsInputSchema(field, required, t);
    case 'color-list-picker':
      return getColorListPickerSchema(field, required, t);
    case 'file-input':
      return getFileInputSchema(field, required, t, dependsOnIds);
    case 'audio':
      return getAudioSchema(required, t);
    default:
      return yup.mixed();
  }
};

const addAtLeastOneFieldValidation = (
  schema: yup.ObjectSchema<any>,
  requiredType: string | undefined,
  requiredFields: string[] | undefined,
  dependsOnIds: string[] | undefined,
  t: TFunction,
): yup.ObjectSchema<any> => {
  if (requiredType !== 'OR' || !requiredFields?.length) return schema;

  return schema.test(
    'at-least-one-filled',
    t('brief.errors.atLeastOneField'),
    function (values) {
      const shouldValidate = dependsOnIds?.every(id => {
        const val = values?.[id];
        if (typeof val === 'string') return val.trim() !== '';
        if (Array.isArray(val)) return val.length > 0;
        if (typeof val === 'object' && val !== null)
          return Object.keys(val).length > 0;
        return Boolean(val);
      });

      if (!shouldValidate) return true;

      const isValid = requiredFields.some(field => {
        const value = values?.[field];
        if (typeof value === 'string') return value.trim() !== '';
        if (Array.isArray(value)) return value.length > 0;
        if (typeof value === 'object' && value !== null)
          return Object.keys(value).length > 0;
        return Boolean(value);
      });

      return (
        isValid ||
        this.createError({
          path: requiredFields[0],
          message: t('brief.errors.atLeastOneField'),
        })
      );
    },
  );
};

export const useBriefForm = ({form}: UseBriefFormProps) => {
  const {t} = useTranslation();
  const requiredFields = form.required?.fields ?? [];
  const requiredType = form.required?.type;

  const schemaShape: Record<string, yup.Schema<any>> = {};

  for (const field of form.fields) {
    const isRequired =
      requiredType !== 'OR' &&
      (isEmpty(requiredFields) || requiredFields.includes(field.id));

    const rules = (field.rules ?? [])
      .map(rule => ruleMap[rule]?.(t))
      .filter((r): r is ValidationRule => !!r);

    const dependsOnIds = field.depends_on ?? [];

    schemaShape[field.id] = createBaseSchema(
      field,
      isRequired,
      t,
      rules,
      dependsOnIds,
    );
  }

  const baseSchema = yup.object().shape(schemaShape);

  const dependsOnIds = form.fields
    .flatMap(field => field.depends_on ?? [])
    .filter((v, i, a) => a.indexOf(v) === i);

  const schema = addAtLeastOneFieldValidation(
    baseSchema,
    requiredType,
    requiredFields,
    dependsOnIds,
    t,
  );

  const getInitialValue = (field: BriefField): any => {
    switch (field.type) {
      case 'color-list-picker':
        return field.value ?? field.options;
      case 'file-input':
        return [];
      default:
        return field.value ?? '';
    }
  };

  return useForm<FormValues>({
    values: form.fields.reduce((acc, field) => {
      acc[field.id] = getInitialValue(field);
      return acc;
    }, {} as FormValues),
    resolver: yupResolver(schema),
    mode: 'onTouched',
  });
};
