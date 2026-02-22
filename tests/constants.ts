import dotenv from 'dotenv';
import path from 'path';

// Nacte .env.local (je-li pritomny)
dotenv.config({
  path: path.resolve(__dirname, '../.env.local'),
  override: false, // OS env ma prednost!
});

// NEKRITICKE konfiguracni data
export const TEST_CONFIG = {
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  testEnv: process.env.TEST_ENV || 'local',
  timeout: parseInt(process.env.TEST_TIMEOUT || '30000', 10),
  headless: process.env.HEADLESS === 'true',
  screenshotOnFailure: process.env.SCREENSHOT_ON_FAILURE !== 'false',
};

// CITLIVA DATA (z OS environment – POVINNE!)
export const TEST_USER = {
  email: process.env.TEST_USER_EMAIL || 'test@test.com',
  password: process.env.TEST_USER_PASSWORD || 'password123',
};

// Validace citlivych dat v CI
if (process.env.CI === 'true') {
  if (!TEST_USER.email || !TEST_USER.password) {
    throw new Error('CI environment detected, but TEST_USER_EMAIL or TEST_USER_PASSWORD not set!');
  }
}

if (process.env.DEBUG === 'true') {
  if (!TEST_USER.email || !TEST_USER.password) {
    throw new Error('DEBUG environment detected, but TEST_USER_EMAIL or TEST_USER_PASSWORD not set!');
  }
}
