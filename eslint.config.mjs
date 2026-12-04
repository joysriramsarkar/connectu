import next from 'eslint-config-next/core-web-vitals';

export default [
  ...next,
  {
    ignores: ['.next/**', 'node_modules/**', 'coverage/**', 'out/**'],
  },
  {
    // Next 16's React Hooks plugin promotes these to errors. They are
    // migration debt, not build blockers; keep them visible as warnings.
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/purity': 'warn',
      'react-hooks/refs': 'warn',
      'import/no-anonymous-default-export': 'warn',
    },
  },
];
