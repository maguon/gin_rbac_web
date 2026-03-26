module.exports = {
  root: true,
  rules: {
    'no-shadow': 'off',
    'no-unused-vars': 'off',
    'jsx-quotes': 'off',
    'space-before-function-paren': 'off',
    'react-hooks/rules-of-hooks': 'off',
    'react-hooks/exhaustive-deps': 'off',
    'react/no-unstable-nested-components': 'off',
    'react/no-string-refs': 'off',
    'eqeqeq': 'off' ,
    
  },
  // parse: 'babel-eslint',
  parserOptions: {
    "ecmaVersion": 7, 
    "sourceType": "module"
  }
};
