import { createClient, type SupportedStorage } from '@supabase/supabase-js';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

const nativeStorage: SupportedStorage = {
  getItem: (key) => SecureStore.getItemAsync(key),
  setItem: (key, value) => SecureStore.setItemAsync(key, value),
  removeItem: (key) => SecureStore.deleteItemAsync(key),
};

const webStorage: SupportedStorage = {
  getItem: async (key) => typeof localStorage === 'undefined' ? null : localStorage.getItem(key),
  setItem: async (key, value) => { if (typeof localStorage !== 'undefined') localStorage.setItem(key, value); },
  removeItem: async (key) => { if (typeof localStorage !== 'undefined') localStorage.removeItem(key); },
};

export const supabaseConfigured = Boolean(url && publishableKey);\n\nexport const getAuthRedirectUrl = () =>\n  Platform.OS === 'web' && typeof window !== 'undefined'\n    ? `${window.location.origin}/auth/callback`\n    : 'bulkshare://auth/callback';
export const supabase = createClient(
  url || 'https://placeholder.supabase.co',
  publishableKey || 'placeholder-publishable-key',
  {
    auth: {
      storage: Platform.OS === 'web' ? webStorage : nativeStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
