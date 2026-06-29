/// <reference types="@capacitor/splash-screen" />
/// <reference types="@capacitor/local-notifications" />
/// <reference types="@capgo/capacitor-updater" />

import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.limemusic.academy',
  appName: '라임뮤직아카데미',
  webDir: 'www',
  backgroundColor: '#ECECE8',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor'
  },
  ios: {
    contentInset: 'always'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1600,
      launchAutoHide: true,
      launchFadeOutDuration: 240,
      backgroundColor: '#ECECE8',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_lime',
      iconColor: '#A8D08D',
      presentationOptions: ['badge', 'sound', 'banner', 'list']
    },
    CapacitorUpdater: {
      // OTA rule for Lime Music: changes limited to www/ can be live-updated.
      // Native folders, plugins, permissions, icons, splash, and AppDelegate changes
      // require a new store build and review.
      appId: 'com.limemusic.academy',
      autoUpdate: 'atBackground',
      appReadyTimeout: 10000,
      keepUrlPathAfterReload: true
    }
  }
};

export default config;
