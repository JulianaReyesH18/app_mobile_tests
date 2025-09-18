import {build} from '@jackfranklin/test-data-bot';
import {Country} from 'react-native-country-picker-modal';

export const countryBuilder = build<Country>('Country', {
  fields: {
    cca2: 'ES',
    callingCode: ['+34'],
    flag: 'https://restcountries.com/data/spain.svg',
    name: 'Spain',
    currency: ['EUR'],
    region: 'Europe',
    subregion: 'Southern Europe',
  },
});
