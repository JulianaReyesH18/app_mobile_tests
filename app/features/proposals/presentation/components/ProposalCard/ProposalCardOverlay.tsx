import OrbidiText from '@app/common/components/OrbidiText';
import React, {ReactNode} from 'react';
import {Pressable, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import tw from 'styles';

interface ProposalCardOverlayProps {
  children?: React.ReactNode;
  showBackdrop?: boolean;
  onPress?: () => void;
}

function ProposalCardOverlay({
  children,
  showBackdrop = true,
  onPress,
}: Readonly<ProposalCardOverlayProps>) {
  return (
    <View style={tw`absolute top-0 bottom-0 right-0 left-0`}>
      {children}

      {showBackdrop && (
        <>
          {onPress && (
            <Pressable
              style={[tw`absolute inset-0 flex-1 rounded z-1 rounded-5`]}
              onPress={onPress}
            />
          )}
          <LinearGradient
            colors={['transparent', `${tw.color('blackSecondary')}`]}
            style={tw`absolute inset-0 flex-1 rounded z-0 rounded-5`}
            start={{x: 0, y: 0.1}}
            end={{x: 0, y: 0.99}}
          />
        </>
      )}
    </View>
  );
}

ProposalCardOverlay.Footer = ({
  title,
  content,
  titleStyle = '',
}: {
  title?: string;
  content?: ReactNode;
  titleStyle?: string;
}) => {
  return (
    <>
      <View style={[tw`absolute bottom-3.5 w-full flex px-4 z-50`]}>
        {!!title && (
          <OrbidiText
            text={title}
            style={tw`text-black font-medium ${titleStyle}`}
          />
        )}
        {content}
      </View>
    </>
  );
};

ProposalCardOverlay.Center = ({children}: {children: ReactNode}) => {
  return (
    <View
      style={tw`absolute w-full h-full flex items-center justify-center z-1`}>
      {children}
    </View>
  );
};

export default ProposalCardOverlay;
