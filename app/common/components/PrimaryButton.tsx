import {
  GestureResponderEvent,
  StyleProp,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import tw from 'styles';
import OrbidiText from './OrbidiText';
import {ActivityIndicator} from 'react-native-paper';

export enum ButtonType {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  WARNING = 'warning',
  DANGER = 'danger',
}
interface ButtonProps {
  text?: string;
  onPress: (event: GestureResponderEvent) => void;
  isSecondary?: boolean;
  child?: React.ReactNode;
  horizontalPadding?: number;
  type?: ButtonType;
  borderColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  buttonStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
  loading?: boolean;
  testID?: string;
}

const PrimaryButton: React.FC<ButtonProps> = ({
  text,
  child,
  isSecondary,
  onPress,
  horizontalPadding = 12,
  type,
  borderColor = 'lightGrayBorderColor',
  containerStyle,
  buttonStyle,
  disabled = false,
  loading,
  testID,
}) => {
  let textStyle = `text-center text-base font-geistMedium `;
  let buttonGradientStart = 'primaryBtnGradientStart';
  let buttonGradientEnd = 'darkBackground';

  if (isSecondary) {
    buttonGradientStart = 'white';
    buttonGradientEnd = 'secondaryBtnGradientEnd';
    textStyle += `text-darkBackground`;
  } else if (type === ButtonType.WARNING) {
    buttonGradientStart = 'warningBtnGradientStart';
    buttonGradientEnd = 'warningBtnGradientStart';
    textStyle += `text-white font-geistMedium text-xl`;
  } else if (disabled) {
    buttonGradientStart = 'lightGrayBorderColor';
    buttonGradientEnd = 'lightGrayBorderColor';
    textStyle += `text-gray`;
  } else {
    textStyle += `text-white`;
  }

  if (type === ButtonType.DANGER) {
    buttonGradientStart = 'dangerBtnGradientStart';
    buttonGradientEnd = 'dangerBtnGradientEnd';
  }

  const content = child || (
    <OrbidiText text={text ?? ''} style={tw`${textStyle}`} />
  );

  const loadingColor = isSecondary ? 'darkBackground' : 'white';

  return (
    <LinearGradient
      colors={[tw.color(buttonGradientStart)!, tw.color(buttonGradientEnd)!]}
      style={[tw`rounded-[7px]`, containerStyle]}>
      <TouchableOpacity
        testID={testID}
        disabled={disabled}
        onPress={e => !disabled && onPress(e)}
        style={[
          tw`rounded-7px justify-center px-${horizontalPadding} py-3 border border-${borderColor}`,
          buttonStyle,
        ]}>
        {loading ? (
          <ActivityIndicator size={24} color={loadingColor} />
        ) : (
          content
        )}
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default PrimaryButton;
