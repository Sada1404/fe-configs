const { PATHS_CONFIG_KEYS } = require('./constants');
const path = require('path');

const DEFAULT_PATHS_CONFIG_MAP = {
  [PATHS_CONFIG_KEYS.ENTRY_FOR_JS_APP]: './src/index.jsx',
  [PATHS_CONFIG_KEYS.ENTRY_FOR_TS_APP]: './src/index.tsx',
  [PATHS_CONFIG_KEYS.APP_SRC]: path.resolve('src'),
  [PATHS_CONFIG_KEYS.BABEL_CONFIG_FILE]: './babel.config.js',
  [PATHS_CONFIG_KEYS.HTML_TEMPLATE]: './public/index.html',
  [PATHS_CONFIG_KEYS.FAVICON]: './public/favicon.ico',
  [PATHS_CONFIG_KEYS.V2S_UI_CORE]: path.resolve('node_modules', 'v2s-ui-core'),
};

class PathsConfigMapper {
  constructor() {
    this.pathsConfigMap = DEFAULT_PATHS_CONFIG_MAP;
  }

  setPathsByKeys(customPathsConfigMap = {}) {
    const modifiedPathsConfigMap = {
      ...this.pathsConfigMap,
      ...customPathsConfigMap,
    };

    this.pathsConfigMap = modifiedPathsConfigMap;
  }

  getPathByKey(key) {
    return key && this.pathsConfigMap[key];
  }
}

module.exports = {
  pathsConfigManager: new PathsConfigMapper(),
};
