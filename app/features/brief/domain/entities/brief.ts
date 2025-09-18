import {Tag} from '../../presentation/components/FormFields/TagSelectableList/TagSelectableList';
import {AllowedExtension} from '../../../../common/utils/FileUtils';

export type BriefFieldLocationItem = {
  code: string;
};

export type FieldRule =
  | 'is_valid_website'
  | 'is_valid_numeric'
  | 'file_array_min'
  | 'audio_object';

export type BriefFieldType =
  | 'text'
  | 'email'
  | 'tel'
  | 'dropdown'
  | 'textarea'
  | 'select'
  | 'audio'
  | 'radiogrid'
  | 'radiogroup'
  | 'file-input'
  | 'tags-input'
  | 'color-list-picker'
  | 'toggle'
  | 'icon-text'
  | 'address';

export type BriefFieldStyleConfig = 'bottom-divider' | 'full-height';

interface BaseBriefField {
  id: string;
  label?: string;
  depends_on?: string[];
  type: BriefFieldType;
  value?: BriefValue;
  style_config?: BriefFieldStyleConfig[];
  source_value_field_id?: string;
  copy_source_trigger?: string;
  rules?: FieldRule[];
}
export interface TextBriefField extends BaseBriefField {
  type: 'text' | 'textarea' | 'email' | 'tel';
  placeholder?: string;
  value?: string | number;
}

interface IconTextBriefField extends BaseBriefField {
  type: 'icon-text';
  icon: string;
  placeholder?: string;
  value?: string;
  help_text?: BriefHelpText;
}

export type AudioBriefFieldValue = {
  name: string;
  extension: string;
  path: string;
};

interface AudioBriefField extends BaseBriefField {
  type: 'audio';
  placeholder?: string;
  value?: [AudioBriefFieldValue];
}

export interface DropdownBriefField extends BaseBriefField {
  type: 'dropdown' | 'select';
  placeholder?: string;
  options: BriefOption[] | GroupedBriefOptions[];
  is_grouped?: boolean;
  value?: string;
}

export interface RadioBriefField extends BaseBriefField {
  type: 'radiogrid' | 'radiogroup';
  options: BriefOption[];
  value?: string | string[];
  mode?: 'multi-select' | 'single-select';
  min?: number;
  max?: number;
}

export interface TagsInputBriefField extends BaseBriefField {
  type: 'tags-input';
  options: Tag[];
  value?: Tag[];
  min?: number;
}
interface ToggleBriefField extends BaseBriefField {
  type: 'toggle';
  value?: boolean;
}

export interface FileInputBriefField extends BaseBriefField {
  type: 'file-input';
  min?: number;
  value?: BriefBrandFilesValues[];
}

export interface ColorPickerBriefField extends BaseBriefField {
  type: 'color-list-picker';
  min?: number;
  placeholder?: string;
  options: BriefColorPickerValues[];
  value?: BriefColorPickerValues[];
}

export interface BriefHelpText {
  type: 'info' | 'error' | 'warning' | 'success';
  title: string;
  description: string;
}

export interface AddressBriefField extends BaseBriefField {
  type: 'address';
  placeholder?: string;
  value?: string;
  options_type?: 'countries' | 'address';
}

export type RequiredConfig = {
  type: 'AND' | 'OR' | 'ALL' | 'NONE';
  fields?: string[];
};

export type BriefValue =
  | string
  | string[]
  | boolean
  | number
  | BriefOption[]
  | BriefColorPickerValues[]
  | BriefBrandFilesValues[]
  | [AudioBriefFieldValue];

export type BriefField =
  | TextBriefField
  | AudioBriefField
  | DropdownBriefField
  | RadioBriefField
  | TagsInputBriefField
  | FileInputBriefField
  | ColorPickerBriefField
  | ToggleBriefField
  | IconTextBriefField
  | AddressBriefField;

export interface BriefOption {
  value: string;
  label: string;
  span?: number;
  cover?: string;
}

export interface GroupedBriefOptions {
  key: string;
  values: BriefOption[];
}

export interface BriefForm {
  id: string;
  title: string;
  description?: string;
  cta: string;
  required?: RequiredConfig;
  fields: BriefField[];
  is_completed: boolean;
}

export interface BriefSection {
  id: string;
  title: string;
  description: string;
  image: string;
  cta: string;
  forms: BriefForm[];
  is_completed: boolean;
  traceable: boolean;
}

export interface BriefColorPickerValues {
  id: string;
  value: string;
}

export interface BriefBrandFilesValues {
  extension: AllowedExtension;
  url: string;
  name: string;
  size: number;
}
