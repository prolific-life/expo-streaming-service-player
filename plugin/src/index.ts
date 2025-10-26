import { ConfigPlugin, withAndroidManifest, withInfoPlist } from '@expo/config-plugins';

const withStreamingServicePlayer: ConfigPlugin = (config) => {
  // iOS configuration
  config = withInfoPlist(config, (config) => {
    // Add Spotify URL scheme for iOS
    if (!config.modResults.CFBundleURLTypes) {
      config.modResults.CFBundleURLTypes = [];
    }
    
    config.modResults.CFBundleURLTypes.push({
      CFBundleURLName: 'spotify',
      CFBundleURLSchemes: ['spotify'],
    });
    
    return config;
  });

  // Android configuration
  config = withAndroidManifest(config, (config) => {
    const androidManifest = config.modResults;
    
    // Add Spotify intent filter
    const mainActivity = androidManifest.application?.activity?.find(
      (activity: any) => activity.$['android:name'] === '.MainActivity'
    );
    
    if (mainActivity) {
      if (!mainActivity['intent-filter']) {
        mainActivity['intent-filter'] = [];
      }
      
      mainActivity['intent-filter'].push({
        action: [{ $: { 'android:name': 'android.intent.action.VIEW' } }],
        category: [
          { $: { 'android:name': 'android.intent.category.DEFAULT' } },
          { $: { 'android:name': 'android.intent.category.BROWSABLE' } },
        ],
        data: [{ $: { 'android:scheme': 'spotify' } }],
      });
    }
    
    return config;
  });

  return config;
};

export default withStreamingServicePlayer;
