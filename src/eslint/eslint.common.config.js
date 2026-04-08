module.exports = {
  env: {
    browser: true,
    es6: true,
    node: true,
  },
  plugins: ['prettier'],
  extends: ['react-app'],
  settings: {
    react: {
      version: 'detect',
    },
  },
  rules: {
    'prettier/prettier': 'error',
    'react/prop-types': 'off',
    'react/jsx-uses-react': 'off',
    'react/react-in-jsx-scope': 'off',
    'no-console': 'error',
    complexity: ['error', 15],
    'max-depth': ['error', { max: 15 }],
    'max-params': ['error', 5],
    'max-statements': ['error', 15],
    'no-unused-vars': 'off',
    'no-unused-labels': 'error',
    'arrow-body-style': ['error', 'as-needed'],
    'import/no-named-as-default': 'off',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
  },
};
