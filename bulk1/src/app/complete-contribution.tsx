import {useLocalSearchParams,router} from 'expo-router';
import {useState} from 'react';
import {View,Text,StyleSheet,ScrollView,Pressable,Image,Alert,TextInput,ActivityIndicator} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import DesignTabBar from '../components/DesignTabBar';

type PaymentMethod='paystack'|'transfer';
export default function CompleteContribution(){
 const p=useLocalSearchParams<{portions?:string}>();
 const portions=Math.max(1,Math.min(5,Number(p.portions)||2));
 const amount=portions*16500;
 const [method,setMethod]=useState<PaymentMethod>('paystack');
 const [email,setEmail]=useState('');
 const [loading,setLoading]=useState(false);
 const continuePayment=async()=>{
  if(method!=='paystack'){Alert.alert('Bank transfer unavailable','A verified BulkShare collection account has not been configured. Please do not transfer money to any placeholder account.');return;}
  if(!/^\S+@\S+\.\S+$/.test(email.trim())){Alert.alert('Email required','Enter a valid email address to continue to Paystack Checkout.');return;}
  setLoading(true);
  try{
   const response=await fetch('/api/paystack/initialize',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.trim(),portions})});
   const data=await response.json();
   if(!response.ok||!data.authorizationUrl){throw new Error(data.error||'Unable to start Paystack checkout.');}
   const {Linking}=require('react-native');
   await Linking.openURL(data.authorizationUrl);
  }catch(error:any){Alert.alert('Payment could not start',error?.message||'Please try again.');}
  finally{setLoading(false);}
 };
 return <View style={s.page}>
  <View style={s.header}><Pressable onPress={()=>router.back()}><Ionicons name="chevron-back" size={22} color="#176344"/></Pressable><Text style={s.head}>Complete your Contribution</Text><View style={{width:20}}/></View>
  <ScrollView contentContainerStyle={s.content}>
   <View style={s.timer}><View style={s.timerTop}><Text style={s.timerLabel}>Contribution summary</Text><Text style={s.pill}>Secure checkout</Text></View><Text style={s.time}>NGN {amount.toLocaleString('en-NG')}</Text></View>
   <View style={s.product}><Image source={require('../../assets/images/mama-gold.png')} style={s.image} resizeMode="contain"/><View style={{flex:1}}><Text style={s.productTitle}>50kg Bag of Mama Gold Rice</Text><Text style={s.productSub}>{portions} Portion(s) ({portions*10}kg) · NGN {amount.toLocaleString('en-NG')}</Text></View></View>
   <Text style={s.section}>Your payment email</Text>
   <TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor="#89958A" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} style={s.email}/>
   <Text style={s.section}>Choose a payment method</Text>
   <Pressable style={[s.method,method==='paystack'&&s.methodSelected]} onPress={()=>setMethod('paystack')}>
    <View style={s.methodIcon}><Ionicons name="card-outline" size={22} color="#176344"/></View>
    <View style={{flex:1}}><Text style={s.methodTitle}>Paystack</Text><Text style={s.methodSub}>Secure checkout for supported cards, bank and transfer methods</Text></View>
    <Ionicons name={method==='paystack'?'radio-button-on':'radio-button-off'} size={20} color="#176344"/>
   </Pressable>
   <Pressable style={[s.method,method==='transfer'&&s.methodSelected]} onPress={()=>setMethod('transfer')}>
    <View style={s.methodIcon}><Ionicons name="business-outline" size={22} color="#176344"/></View>
    <View style={{flex:1}}><Text style={s.methodTitle}>Direct Bank Transfer</Text><Text style={s.methodSub}>Not available until a BulkShare collection account is configured</Text></View>
    <Ionicons name={method==='transfer'?'radio-button-on':'radio-button-off'} size={20} color="#176344"/>
   </Pressable>
   <Text style={s.note}>You will complete payment on Paystack's secure checkout page. BulkShare will verify the transaction with Paystack before showing it as successful.</Text>
   <Pressable style={[s.primary,loading&&{opacity:0.7}]} disabled={loading} onPress={continuePayment}>{loading?<ActivityIndicator color="#fff"/>:<Text style={s.primaryText}>{method==='paystack'?'Continue to Paystack':'Bank Transfer unavailable'}</Text>}</Pressable>
   <Pressable style={s.cancel} onPress={()=>router.back()}><Text style={s.cancelText}>Cancel</Text></Pressable>
  </ScrollView><DesignTabBar/>
 </View>;
}
const s=StyleSheet.create({
 page:{flex:1,backgroundColor:'#FFF3E6'},header:{height:52,paddingHorizontal:16,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},head:{fontSize:12,fontWeight:'900',color:'#29372D'},content:{padding:15,paddingBottom:28},timer:{backgroundColor:'#176344',borderRadius:13,padding:14},timerTop:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},timerLabel:{fontSize:10,color:'#E1EFE5'},pill:{fontSize:9,color:'#fff',backgroundColor:'#26805B',paddingHorizontal:9,paddingVertical:6,borderRadius:12},time:{fontSize:25,color:'#fff',fontWeight:'900',marginTop:8},product:{backgroundColor:'#fff',borderRadius:11,padding:9,marginTop:11,flexDirection:'row',alignItems:'center',gap:9},image:{width:52,height:54,backgroundColor:'#E7F1D9',borderRadius:7},productTitle:{fontSize:10,fontWeight:'900',color:'#29372D'},productSub:{fontSize:8,color:'#7A867B',marginTop:4},section:{fontSize:12,fontWeight:'900',color:'#29372D',marginTop:17,marginBottom:9},email:{backgroundColor:'#fff',borderRadius:10,borderWidth:1,borderColor:'#D7E1D7',padding:13,fontSize:12,color:'#29372D'},method:{backgroundColor:'#fff',borderWidth:1,borderColor:'#E4E5DC',borderRadius:12,padding:12,marginTop:8,flexDirection:'row',alignItems:'center',gap:10},methodSelected:{borderColor:'#176344',backgroundColor:'#F2F8F0'},methodIcon:{width:38,height:38,borderRadius:10,backgroundColor:'#E6F2D6',alignItems:'center',justifyContent:'center'},methodTitle:{fontSize:11,fontWeight:'900',color:'#29372D'},methodSub:{fontSize:9,color:'#667367',marginTop:3,lineHeight:14},note:{fontSize:9,color:'#6D7A6F',lineHeight:14,marginTop:12},primary:{backgroundColor:'#F7941D',padding:13,borderRadius:8,alignItems:'center',justifyContent:'center',marginTop:14,minHeight:44},primaryText:{fontSize:11,color:'#fff',fontWeight:'900'},cancel:{alignItems:'center',padding:10},cancelText:{fontSize:9,color:'#176344',fontWeight:'800'}
});
