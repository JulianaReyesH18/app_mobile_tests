import {DigitalIdentityFormInput} from '@app/features/digitalIdentity/domain/entities/digitalIdentityFormInput';
import React from 'react';
import {Text} from 'react-native';
import ColorFormInput from './ColorFormInput';
import LinkFormInput from './LinkFormInput';
import MultiSelectFormInput from './MultiSelectFormInput';
import SingleSelectFormInput from './SingleSelectFormInput';
import TextAreaFormInput from './TextAreaFormInput';
import TextFormInput from './TextFormInput';
import EmojiFormInput from './EmojiFormInput';
import {CommentResponse} from '@app/features/digitalIdentity/domain/entities/digitalIdentityEntity';
import CommentResponseFormInput from './CommentResponseFormInput';
import SectionTitleFormInput from './SectionTitleFormInput';

const FormInputRenderer = ({
  formInput,
  value,
  onPress,
}: {
  formInput: DigitalIdentityFormInput;
  value: string | string[] | CommentResponse | undefined;
  onPress?: () => void;
}) => {
  switch (formInput.type) {
    case 'text':
      return (
        <TextFormInput
          key={formInput.id}
          label={formInput.label}
          value={value as string}
          onPress={onPress}
        />
      );
    case 'text-area':
      return (
        <TextAreaFormInput
          key={formInput.id}
          label={formInput.label}
          value={value as string}
          onPress={onPress}
        />
      );
    case 'single-select':
      return (
        <SingleSelectFormInput
          key={formInput.id}
          label={formInput.label}
          value={value as string}
          onPress={onPress}
        />
      );
    case 'multi-select':
      return (
        <MultiSelectFormInput
          key={formInput.id}
          label={formInput.label}
          value={value as string[]}
          onPress={onPress}
        />
      );
    case 'color':
      return (
        <ColorFormInput
          key={formInput.id}
          label={formInput.label}
          value={value as string[]}
          onPress={onPress}
        />
      );
    case 'link':
      return (
        <LinkFormInput
          key={formInput.id}
          label={formInput.label}
          value={value as string[]}
          onPress={onPress}
        />
      );
    case 'comment-response':
      return (
        <CommentResponseFormInput
          key={formInput.id}
          label={formInput.label}
          value={value as CommentResponse}
        />
      );
    case 'emoji':
      return (
        <EmojiFormInput
          key={formInput.id}
          label={formInput.label}
          value={value as string[]}
        />
      );
    case 'section-title':
      return (
        <SectionTitleFormInput key={formInput.id} label={formInput.label!} />
      );
    default:
      return <Text key={formInput.id}>{formInput.label}</Text>;
  }
};

export default FormInputRenderer;
