const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const { isDev } = require('./helpers');
const { pathsConfigManager } = require('./PathsConfigMapper');
const { PATHS_CONFIG_KEYS } = require('./constants');

module.exports = () => [
  {
    // Typescript/Javascript Loader
    test: /\.(js|jsx|ts|tsx)$/,
    exclude: /node_modules\/(?!v2s-ui-core)/,
    use: {
      loader: 'babel-loader',
      options: {
        configFile: pathsConfigManager.getPathByKey(
          PATHS_CONFIG_KEYS.BABEL_CONFIG_FILE,
        ),
      },
    },
  },
  {
    // CSS Loader
    test: /\.css$/,
    use: [
      { loader: isDev() ? 'style-loader' : MiniCssExtractPlugin.loader },
      { loader: 'css-loader' },
    ],
  },
  {
    // SCSS (SASS) Loader
    test: /\.s[ac]ss$/i,
    use: [
      { loader: isDev() ? 'style-loader' : MiniCssExtractPlugin.loader },
      { loader: 'css-loader' },
      { loader: 'sass-loader' },
    ],
  },
  {
    // Less Loader
    test: /\.less$/,
    use: [
      { loader: isDev() ? 'style-loader' : MiniCssExtractPlugin.loader },
      { loader: 'css-loader' },
      { loader: 'less-loader' },
    ],
  },
  {
    //Assets Loader
    test: /\.(gif|jpe?g|tiff|png|webp|bmp|svg|eot|ttf|woff|woff2|ico)$/i,
    type: 'asset',
    generator: {
      filename: 'assets/[hash][ext][query]',
    },
  },
];
