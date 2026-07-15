import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.aminpourmand.sofreh',
  appName: 'سُفره',
  webDir: 'dist',
  server: { androidScheme: 'https' },
  android: { minWebViewVersion: 60 },
};

export default config;
