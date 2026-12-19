const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");

const config = {
  resolver: {
    extraNodeModules: new Proxy({}, {
      get: (target, name) => {
        // resolve workspace packages
        return require("path").join(__dirname, "../../packages", name, "src");
      },
    }),
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
