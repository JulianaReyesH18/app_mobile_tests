import {View} from 'react-native';
import {Badge} from 'react-native-paper';
import tw from 'styles';

interface WithBadgeProps {
  children: React.ReactNode;
  value?: number | string;
  visible?: boolean;
  backgroundColor?: string;
  borderStyle?: string;
  positionStyle?: string;
  size?: number;
}

export default function WithBadge({
  children,
  value,
  visible,
  backgroundColor = 'bg-surfaceError',
  positionStyle = '-top-2 -right-2',
  borderStyle = '',
  size = 16,
}: Readonly<WithBadgeProps>) {
  return (
    <View style={tw`relative`}>
      <Badge
        style={tw`absolute z-10 text-3 font-geistMedium ${backgroundColor} ${positionStyle} ${borderStyle}`}
        size={size}
        visible={visible}>
        {value}
      </Badge>
      {children}
    </View>
  );
}
