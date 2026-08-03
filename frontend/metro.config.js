const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
const zustandMiddlewareCjs = require.resolve("zustand/middleware");

// Zustand 5's ESM middleware reads `import.meta.env`. Metro's development web
// bundle is a classic script, so that syntax crashes before React can mount.
// Resolve only this entry point to the equivalent CommonJS build; native and
// production behavior remain unchanged.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === "zustand/middleware") {
    return { filePath: zustandMiddlewareCjs, type: "sourceFile" };
  }

  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
