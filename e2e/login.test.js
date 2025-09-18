/* eslint-disable testing-library/await-async-utils */

const {TEST_IDS} = require('@app/common/constants/testIds');
const {device, element, by, expect, waitFor} = require('detox');

const PHONE = process.env.E2E_PHONE || '3159278494';
const PASS = process.env.E2E_PASS || 'Prueba123';
const COUNTRY = process.env.E2E_COUNTRY || 'Colombia (+57)';

describe('Login Flow (iOS)', () => {
  beforeAll(async () => {
    await device.launchApp({delete: true, newInstance: true});
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('inicia sesión con número y contraseña válidos', async () => {
    // Debug: Check which screen is currently visible
    console.log('=== DEBUGGING CURRENT SCREEN ===');

    // Method 1: Try to wait for verify-account-screen
    /*try {
      await waitFor(element(by.id(TEST_IDS.VERIFY_ACCOUNT_SCREEN)))
        .toBeVisible()
        .withTimeout(8000);
      console.log(':white_check_mark: Currently showing: VerifyAccountScreen');
    } catch (error) {
      console.log(':x: VerifyAccountScreen not visible');
    }*/

    // Method 2: Try to wait for login-screen
    /*try {
      await waitFor(element(by.id('login-screen')))
        .toBeVisible()
        .withTimeout(2000);
      console.log(':white_check_mark: Currently showing: LoginScreen');
    } catch (error) {
      console.log(':x: LoginScreen not visible');
    }*/

    // Method 3: Try to get attributes (alternative approach)
    try {
      const verifyAttrs = await element(
        by.id('verify-account-screen'),
      ).getAttributes();
      console.log(':mag: VerifyAccount attributes available:', !!verifyAttrs);
    } catch (error) {
      console.log(':mag: VerifyAccount attributes not available');
    }

    try {
      const loginAttrs = await element(by.id('login-screen')).getAttributes();
      console.log(':mag: Login attributes available:', !!loginAttrs);
    } catch (error) {
      console.log(':mag: Login attributes not available');
    }

    // Wait for either verify-account-screen or login-screen to be visible
    // The app shows verify-account-screen for unknown devices, login-screen for known devices
    const verifyAccountScreen = element(by.id('verify-account-screen'));
    const loginScreen = element(by.id('login-screen'));

    // Try to wait for verify-account-screen first
    try {
      //await waitFor(verifyAccountScreen).toBeVisible().withTimeout(5000);

      // If we're on verify-account-screen, tap login button to go to login-screen
      await element(by.id('login-button')).tap();
      await waitFor(loginScreen).toBeVisible().withTimeout(5000);
    } catch (error) {
      // If verify-account-screen is not visible, we should be on login-screen
      //await waitFor(loginScreen).toBeVisible().withTimeout(8000);
    }

    await element(by.id('country-picker-button')).tap();

    if (COUNTRY) {
      await element(by.text(COUNTRY)).tap();
    } else {
      await element(by.text(COUNTRY)).atIndex(0).tap();
    }

    await element(by.id('phone-input')).replaceText(PHONE);
    await element(by.id('login-password-input')).replaceText(PASS);

    // Cerrar teclado en iOS tocando fuera
    try {
      await element(by.id('login-screen')).tap({x: 5, y: 5});
    } catch (_) {}

    await element(by.id('login-submit-button')).tap();

    /*await waitFor(element(by.id('verify-account-link')))
      .toBeVisible()
      .withTimeout(12000);

    await expect(element(by.id('verify-account-link'))).toBeVisible();*/
  });
});
