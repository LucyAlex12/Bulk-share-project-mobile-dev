import { useState } from 'react';
import { router } from 'expo-router';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase, supabaseConfigured } from '../lib/supabase';

function normalizePhone(value: string) {
  const digits = value.replace(/\\D/g, '');
  if (digits.startsWith('234')) return digits;
  if (digits.startsWith('0')) return '234' + digits.slice(1);
  return '234' + digits;
}

export default function PhoneLogin() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (loading) return;
    const digits = phone.replace(/\\D/g, '');
    if (digits.length < 10 || password.length < 8) {
      setError('Enter your registered phone number and password.');
      return;
    }
    if (!supabaseConfigured) {
      setError('The app connection is not configured. Please try again later.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { data: email, error: lookupError } = await supabase.rpc('bulkshare_phone_login_email', {
        p_phone: normalizePhone(phone),
        p_password: password,
      });
      if (lookupError) throw lookupError;
      if (!email || typeof email !== 'string') {
        throw new Error('The phone number or password is incorrect. Use the number you registered with.');
      }
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
      router.replace('/tabs/home');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'We could not sign you in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={s.page}>
      <View style={s.top}><Text style={s.logo}><Text style={s.bulk}>Bulk</Text><Text style={s.share}>Share</Text></Text></View>
      <KeyboardAvoidingView style={s.panel} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
          <Pressable onPress={() => router.replace('/welcomepage')} style={s.back}><Ionicons name="chevron-back" size={19} color="#D7E6DC"/><Text style={s.backText}>Back to email login</Text></Pressable>
          <Text style={s.title}>Welcome back!</Text>
          <Text style={s.subtitle}>Log in with the phone number you used when creating your BulkShare account.</Text>
          <View style={s.field}>
            <Ionicons name="call-outline" size={20} color="#C9DFD0"/>
            <Text style={s.prefix}>+234</Text>
            <TextInput value={phone} onChangeText={setPhone} placeholder="801 234 5678" placeholderTextColor="#B5CDBF" keyboardType="phone-pad" autoCapitalize="none" style={s.input}/>
          </View>
          <View style={s.field}>
            <Ionicons name="lock-closed-outline" size={20} color="#C9DFD0"/>
            <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor="#B5CDBF" secureTextEntry={!show} autoCapitalize="none" style={s.input}/>
            <Pressable onPress={() => setShow(!show)} hitSlop={10}><Ionicons name={show ? 'eye-off' : 'eye'} color="#C9DFD0" size={21}/></Pressable>
          </View>
          <Pressable style={s.forgot} onPress={() => router.push('/forgotpage')}><Text style={s.link}>Forgot password?</Text></Pressable>
          {!!error && <Text accessibilityRole="alert" style={s.error}>{error}</Text>}
          <Pressable style={[s.button, loading && {opacity:0.7}]} disabled={loading} onPress={submit}>
            {loading ? <><ActivityIndicator color="#fff"/><Text style={s.buttonText}>Signing in…</Text></> : <Text style={s.buttonText}>Log in</Text>}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const s = StyleSheet.create({
  page:{flex:1,backgroundColor:'#FFF2E3'},
  top:{minHeight:112,justifyContent:'flex-end',paddingBottom:18,paddingHorizontal:26},
  logo:{fontSize:27,fontWeight:'900'},
  bulk:{color:'#168653'},share:{color:'#F7941D'},
  panel:{flex:1,minHeight:0,backgroundColor:'#176344',borderTopRightRadius:76,paddingTop:24},
  content:{flexGrow:1,paddingHorizontal:26,paddingBottom:36},
  back:{flexDirection:'row',alignItems:'center',gap:5,marginBottom:25},
  backText:{fontSize:12,color:'#D7E6DC'},
  title:{fontSize:26,fontWeight:'800',color:'#fff'},
  subtitle:{fontSize:14,color:'#D0E4D8',lineHeight:20,marginTop:7,marginBottom:28},
  field:{minHeight:58,borderWidth:1,borderColor:'#6AA184',borderRadius:10,backgroundColor:'rgba(255,255,255,0.07)',flexDirection:'row',alignItems:'center',gap:10,paddingHorizontal:14,marginBottom:16},
  prefix:{fontSize:15,color:'#E6F1E9',fontWeight:'700'},
  input:{flex:1,minWidth:0,minHeight:54,color:'#fff',fontSize:16,paddingVertical:10},
  forgot:{alignItems:'flex-end',minHeight:34,justifyContent:'center'},
  link:{fontSize:14,color:'#F6A13A',fontWeight:'800'},
  error:{color:'#FFE0D9',fontSize:13,lineHeight:19,marginTop:8},
  button:{backgroundColor:'#F7941D',minHeight:54,borderRadius:10,alignItems:'center',justifyContent:'center',flexDirection:'row',gap:10,marginTop:18},
  buttonText:{color:'#fff',fontWeight:'800',fontSize:16},
});
