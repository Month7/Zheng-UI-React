import type { Config } from 'jest';

const config: Config = {
  rootDir: './',
  verbose: true,
  testEnvironment: 'jsdom',
  preset: 'ts-jest',
  transform: {
    '^.+\\.ts?$': 'ts-jest',
    '\\.[jt]sx?$': 'babel-jest',
  },
  // globals: {
  //   "ts-jest": {
  //     tsconfig: '<rootDir>/tsconfig.test.json'
  //   }
  // },
  transformIgnorePatterns: ['<rootDir>/node_modules/'],
};

export default config;
