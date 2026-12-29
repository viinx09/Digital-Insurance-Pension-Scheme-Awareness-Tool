import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.surakshasetu.awareness',
  appName: 'Suraksha Setu',
  webDir: 'dist',
  server: {
    url: 'https://digital-insurance-pension-scheme.onrender.com',
    cleartext: false,
  },
};

export default config;
