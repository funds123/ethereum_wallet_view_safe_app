import SafeAppsSDK from "@safe-global/safe-apps-sdk";

const sdk = new SafeAppsSDK();

sdk.getSafeInfo().then((info) => {
  console.log("Safe Info Loaded:", info);
});
