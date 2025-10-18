module.exports = {module.exports = {

  testEnvironment: 'jsdom',  testEnvironment: 'jsdom',

  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],

  moduleNameMapper: {  moduleNameMapper: {

    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',

    '\\.(gif|ttf|eot|svg|png|jpg|jpeg)$': '<rootDir>/__mocks__/fileMock.js'    '\\.(gif|ttf|eot|svg|png|jpg|jpeg)$': '<rootDir>/src/__mocks__/fileMock.js'

  },  },

  testMatch: ['**/_test_/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],  testMatch: ['**/__tests__/**/*.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)']

  transform: {};

    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest'
  }
};