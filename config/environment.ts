// config/environment.ts
import dotenv from 'dotenv';
import sit1 from '../testData/sit1.json';
dotenv.config();

function getEnvVar(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const ENV = {
  BASE_URL: getEnvVar('BASE_URL'),
  USER_NAME: getEnvVar('USER_NAME'),
  PASSWORD: getEnvVar('PASSWORD'),
  LOGIN_API_URL: getEnvVar('login_api_url'),
  EVENT_NAME: sit1.EVENT_NAME,
    FULL_NAME: sit1.FULL_NAME,
    EMAIL: sit1.EMAIL,
    PHONE: sit1.PHONE
};