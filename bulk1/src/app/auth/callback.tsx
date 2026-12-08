import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { supabase } from '../../lib/supabase';

export default function AuthCallback() {
  const { code, type, error_description } = useLocalSearchParams<{
    code?: string;
    type?: string;
    error_description?: string;
  }>();
  const [message, setMessage] = useState('Completing your email confirmation…');

  useEffect(() => {
    let active = true;
    (async () => {
      if (error_description) {
        setMessage(String(error_description).replace(/\+/g, ' '));
        return;
      }
      if (!code) {
        setMessage('This confirmation link is incomplete or has expired. Please request a new email.');
        return;
      }
      const { error } = await supabase.auth.exchangeCodeForSession(String(code));
      if (!active) return;
      if (error) {
        setMessage(error.message);
        return;
      }
      router.replace('/tabs/home');
    })();
    return () => { active = false; };
  }, [code, error_description]);

  return (
    <View style={s.page}>
      <ActivityIndicator color="#176344" size="large" />
      <Text style={s.text}>{message}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFF3E6', alignItems: 'center', justifyContent: 'center', padding: 25 },
  text: { fontSize: 14, color: '#526052', marginTop: 18, textAlign: 'center', lineHeight: 21 },
});