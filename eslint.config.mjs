import antfu from '@antfu/eslint-config'

export default antfu({
  formatters: true,
  unocss: true,
  vue: true,
  rules: {
    'no-console': 'off',
  },
  // ignores: [
  //   'node_modules/',
  //   'pnpm-lock.yaml'
  // ]
})
