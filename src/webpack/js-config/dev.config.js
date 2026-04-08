require('dotenv').config();

const path = require('path');
const { merge } = require('webpack-merge');
const baseConfigGetter = require('./base.config');

module.exports = (config = {}, pathsConfigMap = {}, alias = {}) => {
  const baseConfig = baseConfigGetter(pathsConfigMap, alias);

  const devConfig = {
    mode: 'development',
    output: {
      filename: 'js/[name].js',
      chunkFilename: 'js/[name].chunk.js',
      publicPath: '/',
    },
    devtool: 'source-map',
    devServer: {
      hot: true,
      open: true,
      historyApiFallback: true,
      port: process.env.DEV_SERVER_PORT,
      static: {
        directory: path.join(__dirname, 'public'),
      },
    },
    performance: {
      hints: false,
    },
  };

  return merge(baseConfig, devConfig, config);
};
