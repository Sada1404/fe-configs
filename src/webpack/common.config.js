require('dotenv').config();

const { pathsConfigManager } = require('./PathsConfigMapper');
const getModuleRulesConfig = require('./rules');
const plugins = require('./plugins');

module.exports = (pathsConfigMap = {}) => {
  pathsConfigManager.setPathsByKeys(pathsConfigMap);

  const commonConfig = {
    module: {
      rules: getModuleRulesConfig(),
    },
    plugins,
    stats: 'errors-warnings',
    output: {
      publicPath: '/',
    },
  };
  return commonConfig;
};
