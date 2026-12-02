const HTMLWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const Dotenv = require('dotenv-webpack');
const Path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const WebpackUtil = require('./config/webpack.utils.cjs');

const webpackConfigAlias = WebpackUtil.webpackLibraryAliasConfiguration(['e-ui-react']);

const webpackAliasInfo = {
  '@Assets': Path.resolve(__dirname, 'public/assets'),

  // Main Module
  '@MainComponents': Path.resolve(__dirname, 'src/main/components'),
  '@MainConfig': Path.resolve(__dirname, 'src/main/config'),
  '@MainPages': Path.resolve(__dirname, 'src/main/pages'),
  '@MainTemplates': Path.resolve(__dirname, 'src/main/templates'),
  '@MainStaticData': Path.resolve(__dirname, 'src/main/static-data'),

  // Showcase Module
  '@ShowcaseComponents': Path.resolve(__dirname, 'src/showcase/components'),
  '@ShowcaseConfig': Path.resolve(__dirname, 'src/showcase/config'),
  '@ShowcasePages': Path.resolve(__dirname, 'src/showcase/pages'),
  '@ShowcaseTemplates': Path.resolve(__dirname, 'src/showcase/templates'),
  '@ShowcaseStaticData': Path.resolve(__dirname, 'src/showcase/static-data'),

  // DataIntelligence Module
  '@DIComponents': Path.resolve(__dirname, 'src/dataIntelligence/components'),
  '@DIConfig': Path.resolve(__dirname, 'src/dataIntelligence/config'),
  '@DIPages': Path.resolve(__dirname, 'src/dataIntelligence/pages'),
  '@DITemplates': Path.resolve(__dirname, 'src/dataIntelligence/templates'),
  '@DIStaticData': Path.resolve(__dirname, 'src/dataIntelligence/static-data'),

  // Needed when library is linked via `npm link` to app
  react: Path.resolve(__dirname, 'node_modules/react'),
};

const baseUrl = '/';

const createTargetConfig = (
  {
    targetName,
    defaultBuildType,
    entry,
    outputPath,
    port,
    extraCopyPatterns = [],
  },
  env = {},
  options = {}
) => {
  const isDevelopment = options.mode ? options.mode === 'development' : true;
  const buildType = (env && env.buildType) || defaultBuildType;

  const styleHandler = isDevelopment
    ? 'style-loader'
    : MiniCssExtractPlugin.loader;

  const copyPatterns = [
    {
      from: Path.join(__dirname, 'public/fonts'),
      to: Path.join(outputPath, 'fonts'),
      globOptions: {
        dot: true,
        ignore: ['**/.DS_Store'],
      },
      noErrorOnMissing: true,
    },
    {
      from: Path.join(__dirname, 'public/.htaccess'),
      to: outputPath,
      globOptions: { dot: true },
      noErrorOnMissing: true,
    },
    {
      from: Path.join(__dirname, 'public/robots.txt'),
      to: outputPath,
      globOptions: { dot: true },
      noErrorOnMissing: true,
    },
    ...extraCopyPatterns,
  ];

  const plugins = [
    new Dotenv({
      path: Path.resolve(
        __dirname,
        `env/${buildType}/.env.${isDevelopment ? 'development' : 'production'}`
      ),
      systemvars: true,
    }),
    new HTMLWebpackPlugin({
      template: Path.resolve(__dirname, 'public', 'index.html'),
    }),
    new CopyWebpackPlugin({
      patterns: copyPatterns,
    }),
  ];

  if (!isDevelopment) {
    plugins.push(
      new MiniCssExtractPlugin({
        filename: '[name].[contenthash].css',
        chunkFilename: '[id].[contenthash].css',
      })
    );
  }

  return {
    name: targetName,
    mode: isDevelopment ? 'development' : 'production',
    devtool: isDevelopment ? 'eval-cheap-module-source-map' : false,
    performance: {
      hints: isDevelopment ? false : 'warning',
      maxAssetSize: 512000,
      maxEntrypointSize: 512000,
    },
    entry,
    output: {
      path: outputPath,
      filename: isDevelopment ? '[name].bundle.js' : '[name].[contenthash].bundle.js',
      chunkFilename: isDevelopment ? '[name].chunk.js' : '[name].[contenthash].chunk.js',
      assetModuleFilename: 'assets/[name].[hash][ext]',
      publicPath: baseUrl,
      clean: !isDevelopment,
    },
    module: {
      rules: [
        {
          test: /\.txt$/i,
          type: 'asset/source',
        },
        {
          test: /\.(png|jpe?g|gif|webp|svg)$/i,
          type: 'asset/resource',
        },
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'fonts/[name].[hash][ext]',
          },
        },
        {
          test: /\.css$/i,
          use: [styleHandler, 'css-loader'],
        },
        {
          test: /\.s[ac]ss$/i,
          use: [styleHandler, 'css-loader', 'sass-loader'],
        },
        {
          test: /\.js$/i,
          exclude: /node_modules/,
          use: [
            {
              loader: 'babel-loader',
              options: {
                cacheDirectory: true,
                presets: ['@babel/preset-env'],
              },
            },
          ],
        },
      ],
    },
    plugins,
    optimization: {
      splitChunks: {
        chunks: 'all',
      },
      runtimeChunk: isDevelopment ? false : 'single',
    },
    resolve: {
      symlinks: false,
      alias: Object.assign({}, webpackConfigAlias, webpackAliasInfo),
    },
    devServer: {
      historyApiFallback: true,
      port,
      hot: true,
    },
  };
};

const targets = {
  main: {
    targetName: 'main',
    defaultBuildType: 'main',
    entry: './src/main/index.js',
    outputPath: Path.resolve(__dirname, 'dist'),
    port: 9228,
    extraCopyPatterns: [
      {
        from: Path.join(__dirname, 'public/assets'),
        to: Path.join(__dirname, 'dist/assets'),
        globOptions: { dot: true, ignore: ['**/.DS_Store'] },
        noErrorOnMissing: true,
      },
      {
        from: Path.join(__dirname, 'public/sitemaps'),
        to: Path.join(__dirname, 'dist/sitemaps'),
        globOptions: { dot: true, ignore: ['**/.DS_Store'] },
        noErrorOnMissing: true,
      },
      {
        from: Path.join(__dirname, 'nexus'),
        to: Path.join(__dirname, 'dist/nexus'),
        globOptions: { dot: true, ignore: ['**/.DS_Store'] },
        noErrorOnMissing: true,
      },
    ],
  },
  showcase: {
    targetName: 'showcase',
    defaultBuildType: 'showcase',
    entry: './src/showcase/index.js',
    outputPath: Path.resolve(__dirname, 'dist/showcase'),
    port: 9229,
  },
  dataIntelligence: {
    targetName: 'dataIntelligence',
    defaultBuildType: 'dataIntelligence',
    entry: './src/dataIntelligence/index.js',
    outputPath: Path.resolve(__dirname, 'dist/dataIntelligence'),
    port: 9230,
  },
};

module.exports = (env = {}, options = {}) => {
  const selectedTarget = env && env.target;

  if (selectedTarget && targets[selectedTarget]) {
    return createTargetConfig(targets[selectedTarget], env, options);
  }

  return [
    createTargetConfig(targets.main, env, options),
    createTargetConfig(targets.showcase, env, options),
    createTargetConfig(targets.dataIntelligence, env, options),
  ];
};