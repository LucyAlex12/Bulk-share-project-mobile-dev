import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';

const groups = [
  { id: 'rice', title: 'Mama Gold Rice • 50kg', host: 'Lagos Food Circle', joined: 12, total: 20, amount: '₦5,250', status: 'Filling fast', color: '#EAF4E8' },
  { id: 'beans', title: 'Honey Beans • 100kg', host: 'Ikeja Neighbours', joined: 18, total: 25, amount: '₦4,800', status: 'Almost full', color: '#FFF2E4' },
  { id: 'oil', title: 'Vegetable Oil • 25L', host: 'Yaba Buyers Club', joined: 10, total: 15, amount: '₦3,250', status: 'Open group', color: '#F0EFFB' },
];

export default function GroupsScreen() {
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Text style={s.eyebrow}>BULKSHARE COMMUNITY</Text><Text style={s.title}>Group buys</Text>
    <Text style={s.sub}>Shop together, split the quantity, and enjoy wholesale prices.</Text>
    <View style={s.filters}><Text style={s.filterActive}>All groups</Text><Text style={s.filter}>Open</Text><Text style={s.filter}>Almost full</Text></View>
    {groups.map(g => <Pressable key={g.id} style={s.card} onPress={() => router.push('/group-details')}>
      <View style={[s.iconBox,{backgroundColor:g.color}]}><Ionicons name="basket-outline" size={26} color="#236332"/></View>
      <View style={{flex:1}}><View style={s.row}><Text style={s.name}>{g.title}</Text><Ionicons name="chevron-forward" color="#8A918A" size={18}/></View>
      <Text style={s.host}>{g.host}</Text><View style={s.progress}><View style={[s.fill,{width:(g.joined/g.total*100)+'%'}]}/></View>
      <View style={s.row}><Text style={s.meta}>{g.joined} of {g.total} members</Text><Text style={s.amount}>{g.amount}<Text style={s.each}> / portion</Text></Text></View>
      <Text style={s.status}>{g.status}</Text></View>
    </Pressable>)}
    <Pressable style={s.cta} onPress={()=>router.push('/group-details')}><Ionicons name="add-circle-outline" size={20} color="#fff"/><Text style={s.ctaText}>Explore a group</Text></Pressable>
  </ScrollView>;
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:'#F8F7F2'},content:{padding:20,paddingBottom:36},eyebrow:{fontSize:11,letterSpacing:1.4,color:'#E17A21',fontWeight:'800',marginTop:14},title:{fontSize:30,fontWeight:'800',color:'#183F25',marginTop:5},sub:{fontSize:14,color:'#737A72',lineHeight:21,marginTop:7,marginBottom:20},filters:{flexDirection:'row',gap:9,marginBottom:18},filterActive:{backgroundColor:'#1B5E20',color:'#fff',overflow:'hidden',paddingHorizontal:15,paddingVertical:9,borderRadius:22,fontWeight:'700'},filter:{backgroundColor:'#fff',color:'#59645A',overflow:'hidden',paddingHorizontal:15,paddingVertical:9,borderRadius:22},card:{backgroundColor:'#fff',borderRadius:18,padding:15,marginBottom:13,flexDirection:'row',gap:13},iconBox:{width:54,height:54,borderRadius:15,alignItems:'center',justifyContent:'center'},row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},name:{fontSize:15,fontWeight:'800',color:'#202820',flex:1},host:{fontSize:12,color:'#7D857C',marginTop:4},progress:{height:7,backgroundColor:'#E8ECE6',borderRadius:9,overflow:'hidden',marginTop:13,marginBottom:7},fill:{height:'100%',backgroundColor:'#3B9149',borderRadius:9},meta:{fontSize:11,color:'#7B837A'},amount:{fontSize:13,fontWeight:'800',color:'#1B5E20'},each:{fontWeight:'400',color:'#899087',fontSize:10},status:{fontSize:11,color:'#D9781D',fontWeight:'700',marginTop:7},cta:{backgroundColor:'#E87922',borderRadius:14,padding:15,alignItems:'center',justifyContent:'center',flexDirection:'row',gap:8,marginTop:5},ctaText:{color:'#fff',fontWeight:'800'}});
