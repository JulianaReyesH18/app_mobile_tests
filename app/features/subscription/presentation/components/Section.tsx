import React from 'react';
import {List} from 'react-native-paper';
import {Text, View} from 'react-native';
import tw from 'styles';
import {SubscriptionService} from '@app/features/subscription/domain/entities/subscription';
import ServiceItem from '@app/features/subscription/presentation/components/ServiceItem';

const Section = ({
  title = '',
  services,
  button,
  onPressItem,
}: {
  title?: string;
  services: SubscriptionService[];
  button?: {text: string; action: (name: string) => void};
  onPressItem?: (itemIdentifier: string) => void;
}) => {
  return (
    <List.Section>
      <View>
        {title && (
          <Text style={tw`text-textSub font-geistMedium text-4 mb-2 mt-4`}>
            {title}
          </Text>
        )}
        <View style={tw`bg-white shadow-md rounded-lg overflow-hidden`}>
          {services.map((service, index, arr) => {
            const isLast = index === arr.length - 1;
            return (
              <ServiceItem
                key={index}
                name={service.name}
                slug={service.slug}
                status={service.status}
                links={service.links}
                products={service.products}
                button={button}
                description={service.description}
                isLast={isLast}
                onPress={onPressItem}
              />
            );
          })}
        </View>
      </View>
    </List.Section>
  );
};

export default Section;
