import {useState} from 'react';
import {router} from 'expo-router';
import {View,Text,TextInput,Pressable,StyleSheet,ScrollView,StatusBar,ActivityIndicator} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {supabase,supabaseConfigured} from '../lib/supabase';

export default function Login(){
 const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
 const [show,setShow]=useState(false); const [remember,setRemember]=useState(true);
 const [error,setError]=useState(''); const [loading,setLoading]=useState(false);
 const submit=async()=>{
  if(!/^\S+@\S+\.\S+$/.test(email.trim())||password.length<8){setError('Enter a valid email address and a password of at least 8 characters.');return;}
  if(!supabaseConfigured){setError('The app connection is not configured. Please try again later.');return;}
  setLoading(true);setError('');
  const {error}=await supabase.auth.signInWithPassword({email:email.trim().toLowerCase(),password});
  setLoading(false);
  if(error){setError(error.message);return;}
  router.replace('/tabs/home');
 };
 return <View style={s.page}><StatusBar barStyle="dark-content"/><View style={s.top}><Text style={s.logo}><Text style={s.bulk}>Bulk</Text><Text style={s.share}>Share</Text></Text></View><View style={s.panel}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.inner}>
  <Text style={s.title}>Welcome Back!</Text><Text style={s.sub}>Join group buys and make your food budget go further.</Text>
  <View style={s.field}><Ionicons name="mail-outline" size={17} color="#C9DFD0"/><TextInput value={email} onChangeText={setEmail} placeholder="Email Address" placeholderTextColor="#B5CDBF" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} style={s.input}/></View>
  <View style={s.field}><Ionicons name="lock-closed-outline" size={17} color="#C9DFD0"/><TextInput value={password} onChangeText={setPassword} placeholder="Enter Password" placeholderTextColor="#B5CDBF" secureTextEntry={!show} style={s.input}/><Pressable onPress={()=>setShow(!show)}><Ionicons name={show?'eye-off':'eye'} color="#C9DFD0" size={18}/></Pressable></View>
  <View style={s.row}><Pressable onPress={()=>setRemember(!remember)} style={s.row}><Ionicons name={remember?'checkbox':'square-outline'} size={16} color="#F7941D"/><Text style={s.small}> Remember me</Text></Pressable><Pressable onPress={()=>router.push('/forgotpage')}><Text style={s.link}>Forgot Password?</Text></Pressable></View>
  {!!error&&<Text style={s.error}>{error}</Text>}
  <Pressable style={[s.primary,loading&&{opacity:.7}]} disabled={loading} onPress={submit}>{loading?<ActivityIndicator color="#fff"/>:<Text style={s.primaryText}>Log In</Text>}</Pressable>
  <View style={s.footer}><Text style={s.small}>Don't have an account? </Text><Pressable onPress={()=>router.push('/signup')}><Text style={s.link}>Sign up</Text></Pressable></View>
 </ScrollView></View></View>
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#FFF2E3'},top:{height:150,justifyContent:'flex-end',paddingHorizontal:24,paddingBottom:20},logo:{fontSize:26,fontWeight:'900'},bulk:{color:'#168653'},share:{color:'#F7941D'},panel:{flex:1,backgroundColor:'#176344',borderTopRightRadius:105,paddingHorizontal:24,paddingTop:28},inner:{paddingBottom:35},title:{fontSize:22,fontWeight:'800',color:'#fff'},sub:{fontSize:11,color:'#D0E4D8',marginTop:5,marginBottom:26},field:{height:48,borderBottomWidth:1,borderColor:'#5C997B',flexDirection:'row',alignItems:'center',gap:9,marginBottom:16},input:{flex:1,color:'#fff',fontSize:13},row:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},small:{fontSize:10,color:'#D7E6DC'},link:{fontSize:10,color:'#F6A13A',fontWeight:'800'},primary:{backgroundColor:'#F7941D',height:44,borderRadius:8,alignItems:'center',justifyContent:'center',marginTop:20},primaryText:{color:'#fff',fontWeight:'800',fontSize:13},footer:{flexDirection:'row',justifyContent:'center',marginTop:25},error:{color:'#FFD0C8',fontSize:11,marginTop:8}});