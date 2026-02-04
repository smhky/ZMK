const { withSkia } = require('@shopify/react-native-skia/webpack');

module.exports = (env, argv) => {
  // Directly require and invoke @expo/webpack-config
  const config = require('@expo/webpack-config')(env, argv);
  
  // It's good practice to ensure all web extensions are resolved.
  config.resolve.extensions.push('.web.js', '.web.ts', '.web.tsx');

  // Wrap the modified config with Skia's web support
  return withSkia(config);
};
