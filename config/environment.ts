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

export type Credentials = {
  USER_NAME: string;
  PASSWORD: string;
};


function getWorkerCredentials(): Credentials[] {
  const raw = process.env.WORKER_USERS;
  if (!raw) {
    return [{ USER_NAME: getEnvVar('USER_NAME'), PASSWORD: getEnvVar('PASSWORD') }];
  }

  return raw
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const separatorIndex = entry.indexOf(':');
      if (separatorIndex === -1) {
        return { USER_NAME: entry, PASSWORD: getEnvVar('PASSWORD') };
      }
      const userName = entry.slice(0, separatorIndex).trim();
      const password = entry.slice(separatorIndex + 1).trim();
      return {
        USER_NAME: userName || getEnvVar('USER_NAME'),
        PASSWORD: password || getEnvVar('PASSWORD'),
      };
    });
}

export const ENV = {
  BASE_URL: getEnvVar('BASE_URL'),
  USER_NAME: getEnvVar('USER_NAME'),
  PASSWORD: getEnvVar('PASSWORD'),
  LOGIN_API_URL: getEnvVar('LOGIN_API_URL'),
  EVENT_NAME: sit1.EVENT_NAME,
  FULL_NAME: sit1.FULL_NAME,
  EMAIL: sit1.EMAIL,
  PHONE: sit1.PHONE,
  getUserForWorker(_parallelIndex: number): Credentials {
    const workerCredentials = getWorkerCredentials();
    return workerCredentials[_parallelIndex % workerCredentials.length];
  },
};