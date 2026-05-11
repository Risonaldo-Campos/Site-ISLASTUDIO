import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  {
    ignores: ['.next/**', 'node_modules/**', 'out/**']
  },
  ...nextVitals,
  {
    rules: {
      'react/react-in-jsx-scope': 'off'
    }
  }
];

export default config;
