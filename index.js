/**
 * @format
 */

// // index.js or App.js

import 'reflect-metadata';
// import { Container } from 'typedi';
// import ApiAuthDataSourceImpl from './app/features/auth/data/apiAuthDataSourceImpl';
// import AuthRepositoryImpl from './app/features/auth/data/authRepositoryImpl';

// // Set up Typedi container
// Container.set({
//     id: "AuthDataSource",
//     type: ApiAuthDataSourceImpl
// });

// Container.set({
//     id: AuthRepositoryImpl,
//     factory: (container) => new AuthRepositoryImpl(container.get("AuthDataSource"))
// });
// import { setUpContainer } from './app/features/auth/domain/dependencyInjectionSetup';

// // Set up the TypeDI container
// setUpContainer();

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import FirebasePushNotification from '@app/common/utils/PushNotification/FirebasePushNotification';

const firebasePushNotification = new FirebasePushNotification();

firebasePushNotification
  .initConfig()
  .then(_ => {
    console.log('firebasePushNotification config ok');
  })
  .catch(e => console.log(e));

AppRegistry.registerComponent(appName, () => App);
