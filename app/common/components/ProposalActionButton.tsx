import OrbidiText from '@app/common/components/OrbidiText';
import {GestureResponderEvent, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import {Shadow} from 'react-native-shadow-2';

interface ProposalActionButtonProps {
  onClick: (event: GestureResponderEvent) => void;
  actionTitle?: string;
  actionDescription?: string;
  actionDescriptionColor?: string;
  iconSize?: number;
  iconColor?: string;
  ctaIconColor?: string;
  width?: number;
  height?: number;
  child?: React.ReactNode;
  showTrailingIcon?: boolean;
  trailingIconSrc?: string;
  disabled?: boolean;
  shadowColor?: string;
  contentAlignment?: 'center' | 'start' | 'end';
  startIcon?: JSX.Element;
  fullWidth?: boolean;
  testID?: string;
}

const ProposalActionButton = ({
  onClick,
  actionTitle,
  actionDescription,
  iconSize = 15,
  actionDescriptionColor,
  child,
  showTrailingIcon = true,
  disabled,
  trailingIconSrc = 'chevron-right',
  shadowColor = '#0307121f',
  startIcon,
  contentAlignment = 'end',
  fullWidth = true,
  testID,
}: ProposalActionButtonProps) => {
  const trailingIconColor = tw.color('titlePrimary');
  const childFlex = contentAlignment === 'end' ? `flex-1` : `flex-initial`;

  return (
    <Shadow distance={1} startColor={shadowColor} offset={[0.5, 1.5]}>
      <LinearGradient
        colors={[tw.color('white')!, tw.color('secondaryBtnGradientEnd')!]}
        style={[tw`rounded-3xl`]}>
        <TouchableOpacity
          testID={testID}
          onPress={onClick}
          style={[
            tw`flex-row items-center px-4 py-1 rounded-3xl border-2 border-lightGrayBorderColor relative h-12 border`,
          ]}
          disabled={disabled}>
          <View style={tw`flex-row items-center justify-center`}>
            {actionTitle && (
              <OrbidiText
                text={actionTitle}
                style={tw`text-textSoft text-sm font-geistMedium`}
              />
            )}
            {child ? (
              <View
                style={tw`${childFlex} flex-row items-center justify-${contentAlignment}`}>
                {child}
              </View>
            ) : (
              <View
                style={tw`flex-row items-center justify-end ${
                  fullWidth ? 'flex-1' : ''
                }`}>
                {startIcon && (
                  <View style={tw`w-[${iconSize}px] mr-1`}>{startIcon}</View>
                )}
                <OrbidiText
                  text={actionDescription || ''}
                  numberOfLines={1}
                  style={tw`font-geistMedium ${
                    actionDescriptionColor || ''
                  } text-center`}
                />
              </View>
            )}

            {showTrailingIcon && (
              <View style={tw`ml-1 justify-center items-center `}>
                <Icon
                  source={trailingIconSrc}
                  size={16}
                  color={trailingIconColor}
                />
              </View>
            )}
          </View>
        </TouchableOpacity>
      </LinearGradient>
    </Shadow>
  );
};

export default ProposalActionButton;
