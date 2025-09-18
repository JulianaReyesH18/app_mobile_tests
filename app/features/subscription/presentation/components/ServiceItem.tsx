import {SubscriptionService} from '@app/features/subscription/domain/entities/subscription';
import React, {useState} from 'react';
import {Pressable, Text, View} from 'react-native';
import {Button, List, MD3Colors} from 'react-native-paper';
import tw from 'styles';
import {ServiceIcon} from '../constants/serviceIcon';
import {useTranslation} from 'react-i18next';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const ServiceItem = ({
  name,
  slug,
  status,
  links,
  products,
  button,
  description,
  isLast,
  onPress,
}: SubscriptionService & {
  button?: {text: string; action: (name: string) => void};
  isLast?: boolean;
  onPress?: (serviceSlug: string) => void;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const serviceIcon = ServiceIcon[slug];
  const statusService: boolean = status === 'active';
  const {t} = useTranslation();
  const {trackEvent} = useEventTrack();

  const handleItemPress = () => {
    if (!isExpanded) {
      onPress && onPress(slug);
    }
  };

  return (
    <List.Accordion
      style={tw`bg-white
          h-14 flex flex-row items-center justify-between
          ${isExpanded || isLast ? '' : 'border-b border-b-graySecondary'} 
        `}
      title={name}
      titleStyle={tw`font-geistMedium text-3 text-black pr-8 text-2.5`}
      titleNumberOfLines={2}
      onPress={handleItemPress}
      left={_ => (
        <View style={tw` flex items-center justify-center ml-4 text-lg`}>
          {serviceIcon}
        </View>
      )}
      right={props => {
        setIsExpanded(props.isExpanded);

        return (
          <View
            style={tw`flex flex-row items-center gap-4 h-full
          justify-center
        `}>
            <Text
              style={tw`px-2 py-1 rounded-md overflow-hidden leading-1 font-geistBold text-2.5 text-white uppercase
        ${statusService ? 'bg-green' : 'bg-gray'}
          `}>
              {statusService
                ? t('yourServices.section.status.active')
                : t('yourServices.section.status.inactive')}
            </Text>
            <List.Icon
              {...props}
              icon={props.isExpanded ? 'chevron-up' : 'chevron-down'}
              style={tw`text-gray h-8`}
              color={
                props.isExpanded ? MD3Colors.tertiary10 : MD3Colors.secondary80
              }
            />
          </View>
        );
      }}
      description={
        links?.length &&
        !isExpanded && (
          <View>
            {links.map((link, index) => (
              <Pressable
                key={index}
                onPress={() => {
                  trackEvent('services.linkClick');
                }}>
                <Text
                  style={tw`text-primaryBase font-semibold underline text-2.5 pt-1`}>
                  {link.text}
                </Text>
              </Pressable>
            ))}
          </View>
        )
      }>
      <View
        style={tw`
              -mt-4 
              w-full
              pb-6
              pt-2
              gap-1
              flex flex-col justify-between
              border-b border-graySecondary
            `}>
        {products.map((product, index) => (
          <View
            key={index}
            style={tw`flex-row items-center gap-2  flex-1 max-w-full  ml-5.5
              ${product.active ? 'opacity-100' : 'opacity-40'}
            `}>
            <View
              style={tw`h-3 w-3 rounded-full ${
                product.active ? 'bg-green' : 'bg-gray'
              }`}
            />
            <Text
              style={tw`flex-wrap h-full flex justify-center text-2.5 font-geistRegular text-gray pr-8`}
              numberOfLines={2}>
              {product.name}
            </Text>
          </View>
        ))}

        <View>
          {description && (
            <Text style={tw`text-gray text-2.5 font-geistMedium ml-5.5 mt-2`}>
              {description}
            </Text>
          )}
        </View>

        {button && !statusService && (
          <View style={tw`bg-white pb-4 `}>
            <Pressable onPress={() => button.action(name)}>
              <Button
                style={tw` underline mt-4 bg-black text-white mr-16 ml-5
                `}>
                <Text style={tw`text-white`}>{button.text}</Text>
              </Button>
            </Pressable>
          </View>
        )}
      </View>
    </List.Accordion>
  );
};

export default ServiceItem;
