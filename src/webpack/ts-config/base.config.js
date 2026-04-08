require('dotenv').config();

const { merge } = require('webpack-merge');
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const commonConfigGetter = require('../common.config');
const { pathsConfigManager } = require('../PathsConfigMapper');
const { PATHS_CONFIG_KEYS } = require('../constants');

module.exports = (pathsConfigMap = {}) => {
  const commonConfig = commonConfigGetter(pathsConfigMap);

  const baseConfig = {
    entry: [
      pathsConfigManager.getPathByKey(PATHS_CONFIG_KEYS.ENTRY_FOR_TS_APP),
    ],
    resolve: {
      extensions: ['.js', '.ts', '.jsx', '.tsx', '.css'],
      plugins: [new TsconfigPathsPlugin()],
    },
    plugins: [new ForkTsCheckerWebpackPlugin()],
  };

  return merge(commonConfig, baseConfig);
};
