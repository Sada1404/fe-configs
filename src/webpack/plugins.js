const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const BundleAnalyzerPlugin =
  require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const { pathsConfigManager } = require('./PathsConfigMapper');
const { PATHS_CONFIG_KEYS } = require('./constants');

module.exports = [
  new HtmlWebpackPlugin({
    template: pathsConfigManager.getPathByKey(PATHS_CONFIG_KEYS.HTML_TEMPLATE),
    favicon: pathsConfigManager.getPathByKey(PATHS_CONFIG_KEYS.FAVICON),
    inject: true,
  }),
  new MiniCssExtractPlugin({
    filename: 'css/[name].[chunkhash].css',
    chunkFilename: 'css/[name].[chunkhash].chunk.css',
  }),
  new webpack.DefinePlugin({
    'process.env': JSON.stringify(process.env),
  }),
  new BundleAnalyzerPlugin({
    analyzerMode: process.env.BUNDLE_ANALYZE ? 'server' : 'disabled',
    analyzerPort: 8989,
  }),
].filter(Boolean);
