// eslint-disable-next-line @typescript-eslint/no-require-imports
const nextJest = require('next/jest');

const createJestConfig = nextJest({
    dir: './',
});

const customJestConfig = {
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    testEnvironment: 'jest-environment-jsdom',
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        "^react-markdown$": "<rootDir>/__mocks__/react-markdown.js",
        "^react-gfm$": "<rootDir>/__mocks__/react-gfm.js",
        "^lucide-react$": "<rootDir>/__mocks__/lucide-react.js",

    },
    coveragePathIgnorePatterns: [
        '<rootDir>/src/components/ui/'
    ],
    transform: {
        "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
    },
    transformIgnorePatterns: [
        "/node_modules/(?!lucide-react/.*)",
        "/node_modules/(?!react-markdown|remark-gfm)"
    ],
};

module.exports = createJestConfig(customJestConfig);
