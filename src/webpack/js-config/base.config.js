require('dotenv').config();

const { merge } = require('webpack-merge');
const commonConfigGetter = require('../common.config');
const { pathsConfigManager } = require('../PathsConfigMapper');
const { PATHS_CONFIG_KEYS } = require('../constants');

module.exports = (pathsConfigMap = {}, alias = {}) => {
  const commonConfig = commonConfigGetter(pathsConfigMap);

  const baseConfig = {
    entry: [
      pathsConfigManager.getPathByKey(PATHS_CONFIG_KEYS.ENTRY_FOR_JS_APP),
    ],
    resolve: {
      extensions: ['.js', '.ts', '.jsx', '.tsx', '.css'],
      alias,
    },
  };

  return merge(commonConfig, baseConfig);
};
