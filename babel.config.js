module.exports = {
  presets: ['@react-native/babel-preset', '@babel/preset-typescript'],
  plugins: [
    ['@babel/plugin-proposal-decorators', {legacy: true}, 'nativewind/babel'],
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@app': './app',
          '@libs': './app/common/libs',
          '@common': './app/common',
          '@constants': './app/common/constants',
          '@components': './app/common/components',
          '@assets': './assets',
          styles: './tailwind.ts',
        },
      },
    ],
    'module:react-native-dotenv',
    'react-native-reanimated/plugin', // This needs to be at the end
  ],
};
