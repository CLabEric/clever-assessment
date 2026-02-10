/** @type {import('jest').Config} */
const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
});

// Add any custom config to be passed to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^.+\.(css|less|scss)$': 'identity-obj-proxy', // Mock CSS imports
  },
  transform: {
    '^.+\.(js|jsx|ts|tsx)$': ['babel-jest', { presets: ['next/babel'] }],
  },
  // If using TypeScript, make sure to use preset-typescript for babel-jest
  // If your TypeScript files are .ts or .tsx, then babel-jest with @babel/preset-typescript should handle them.
  // The 'next/babel' preset already handles TypeScript.
};

// createJestConfig is exported in this way to ensure that next/jest can load the Next.js configuration, which is essential for a Next.js environment.
module.exports = createJestConfig(customJestConfig);