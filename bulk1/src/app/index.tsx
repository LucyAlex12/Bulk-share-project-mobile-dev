import {ImageBackground,View,Text,Pressable,StyleSheet,StatusBar} from 'react-native';
import {router} from 'expo-router';

export default function Landing(){
  return <ImageBackground source={require('../../assets/images/market.png')} resizeMode="cover" style={s.background}>
    <StatusBar barStyle="light-content" backgroundColor="#17251C"/>
    <View style={s.overlay}/>
    <View style={s.content}>
      <View style={s.brand}><Text style={s.logo}><Text style={s.bulk}>Bulk</Text><Text style={s.share}>Share</Text></Text></View>
      <Text style={s.tagline}>Foodstuff Group-Buying &amp; Sharing Platform</Text>
      <Pressable style={s.button} onPress={()=>router.replace('/welcomepage')}>
        <Text style={s.buttonText}>Get Started</Text>
      </Pressable>
    </View>
  </ImageBackground>;
}
const s=StyleSheet.create({
  background:{flex:1,justifyContent:'center',backgroundColor:'#173B2B'},
  overlay:{...StyleSheet.absoluteFillObject,backgroundColor:'rgba(0,0,0,0.58)'},
  content:{flex:1,alignItems:'center',justifyContent:'center',paddingHorizontal:28},
  brand:{marginBottom:12},
  logo:{fontSize:39,fontWeight:'900',letterSpacing:-1},
  bulk:{color:'#19B66B'},
  share:{color:'#F7941D'},
  tagline:{fontSize:17,color:'#FFFFFF',textAlign:'center',lineHeight:25,fontWeight:'500',marginBottom:58},
  button:{position:'absolute',bottom:74,left:28,right:28,height:62,borderRadius:32,backgroundColor:'#F7941D',alignItems:'center',justifyContent:'center'},
  buttonText:{fontSize:20,color:'#FFFFFF',fontWeight:'800'}
});