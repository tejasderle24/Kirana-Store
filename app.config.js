
const IS_DEV = process.env.APP_VARIANT === "development";
const IS_PREVIEW = process.env.APP_VARIANT === "preview";

const appName = IS_DEV
  ? "Kirana(dev)"
  : IS_PREVIEW
    ? "Kirana store"
    : "Kirana store";

const packageName = IS_DEV
  ? "com.kiranastore.dev"
  : "com.kiranastore";

export default ({ config }) => ({
  ...config,

  name: appName,

  android: {
    ...config.android,
    package: packageName
  },

  extra: {
    ...config.extra,
    appVariant: IS_DEV
      ? "development"
      : IS_PREVIEW
        ? "preview"
        : "production"
  }
});
