require('dotenv').config();

const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

const { merge } = require('webpack-merge');
const baseConfigGetter = require('./base.config');

module.exports = (config = {}, pathsConfigMap = {}, alias = {}) => {
  const baseConfig = baseConfigGetter(pathsConfigMap, alias);

  const prodConfig = {
    mode: 'production',
    output: {
      filename: 'js/[name].[chunkhash].js',
      chunkFilename: 'js/[name].[chunkhash].chunk.js',
      clean: true,
    },
    optimization: {
      minimize: true,
      minimizer: [
        new TerserPlugin({
          terserOptions: {
            sourceMap: true,
          },
        }),
        new CssMinimizerPlugin(),
      ],
      sideEffects: true,
      concatenateModules: true,
      runtimeChunk: 'single',
      splitChunks: {
        chunks: 'all',
        maxInitialRequests: 10,
        minSize: 0,
        cacheGroups: {
          corejs: {
            test: /core-js/,
            name: 'corejs',
            chunks: 'all',
          },
          vendor: {
            name: 'vendors',
            test: /[\\/]node_modules[\\/]/,
            chunks: 'all',
          },
        },
      },
    },
  };
  return merge(baseConfig, prodConfig, config);
};
