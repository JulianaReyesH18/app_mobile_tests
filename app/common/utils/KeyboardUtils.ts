import {BriefFieldType} from '@app/features/brief/domain/entities/brief';
import {KeyboardTypeOptions} from 'react-native';

export type AutoCapitalizeOptions =
  | 'none'
  | 'sentences'
  | 'words'
  | 'characters';

class KeyboardUtils {
  static getPhonePad(type: BriefFieldType): KeyboardTypeOptions {
    switch (type) {
      case 'tel':
        return 'phone-pad';
      case 'email':
        return 'email-address';
      default:
        return 'default';
    }
  }

  static getAutoCapitalize(type: BriefFieldType): AutoCapitalizeOptions {
    if (type === 'email') {
      return 'none';
    }
    return 'sentences';
  }
}

export default KeyboardUtils;
