import {useMemo,useState} from 'react';
import {router} from 'expo-router';
import {View,Text,TextInput,Pressable,ScrollView,StyleSheet,ActivityIndicator,Alert,Image} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {supabase} from '../lib/supabase';

const PRODUCT_SUGGESTIONS = [
  {name:'Rice', imageUrl:'https://raw.githubusercontent.com/LucyAlex12/Bulk-share-project-mobile-dev/feat/bulkshare-complete-ui/bulk1/assets/images/ricey.png'},
  {name:'Beans', imageUrl:'https://raw.githubusercontent.com/LucyAlex12/Bulk-share-project-mobile-dev/feat/bulkshare-complete-ui/bulk1/assets/images/beans2.png'},
  {name:'Vegetable oil', imageUrl:'https://raw.githubusercontent.com/LucyAlex12/Bulk-share-project-mobile-dev/feat/bulkshare-complete-ui/bulk1/assets/images/cooking%20oil.png'},
  {name:'Cooking oil', imageUrl:'https://raw.githubusercontent.com/LucyAlex12/Bulk-share-project-mobile-dev/feat/bulkshare-complete-ui/bulk1/assets/images/cooking%20oil.png'},
  {name:'Palm oil', imageUrl:'https://raw.githubusercontent.com/LucyAlex12/Bulk-share-project-mobile-dev/feat/bulkshare-complete-ui/bulk1/assets/images/oil1.png'},
  {name:'Seasoning cubes', imageUrl:'https://raw.githubusercontent.com/LucyAlex12/Bulk-share-project-mobile-dev/feat/bulkshare-complete-ui/bulk1/assets/images/seasoning.png'},
];

export default function CreateGroup(){
  const [business,setBusiness]=useState('');
  const [address,setAddress]=useState('');
  const [product,setProduct]=useState('');
  const [productImageUrl,setProductImageUrl]=useState<string|null>(null);
  const [selectedProduct,setSelectedProduct]=useState<string|null>(null);
  const [description,setDescription]=useState('');
  const [unit,setUnit]=useState('kg');
  const [price,setPrice]=useState('');
  const [target,setTarget]=useState('100');
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState('');

  const suggestions=useMemo(()=>{
    const query=product.trim().toLowerCase();
    if(!query||selectedProduct)return [];
    return PRODUCT_SUGGESTIONS.filter(item=>item.name.toLowerCase().includes(query)).slice(0,5);
  },[product,selectedProduct]);

  const chooseProduct=(item:{name:string;imageUrl:string})=>{
    setProduct(item.name);
    setProductImageUrl(item.imageUrl);
    setSelectedProduct(item.name);
  };

  const submit=async()=>{
    if(loading)return;
    const p=Number(price),t=Number(target);
    if(!business.trim()||!product.trim()||!Number.isFinite(p)||p<=0||!Number.isFinite(t)||t<=0){
      setError('Enter your business name, product, price per unit and group target.');
      return;
    }
    setLoading(true);setError('');
    try{
      const {data:{user},error:userError}=await supabase.auth.getUser();
      if(userError)throw userError;
      if(!user){router.replace('/welcomepage');return;}
      const {data:seller,error:sellerError}=await supabase.from('seller_profiles').upsert({user_id:user.id,business_name:business.trim(),address:address.trim()||null},{onConflict:'user_id'}).select().single();
      if(sellerError)throw sellerError;
      if(!seller)throw new Error('Could not save seller profile.');
      const {data:item,error:itemError}=await supabase.from('products').insert({
        seller_id:seller.id,
        name:product.trim(),
        description:description.trim()||null,
        category:'Groceries',
        unit,
        price_per_unit:p,
        image_url:productImageUrl,
        is_active:true
      }).select().single();
      if(itemError)throw itemError;
      if(!item)throw new Error('Could not create product.');
      const {data:group,error:groupError}=await supabase.from('group_purchases').insert({product_id:item.id,created_by:user.id,title:product.trim(),description:description.trim()||null,target_quantity:t,price_per_unit:p,currency:'NGN',status:'open'}).select().single();
      if(groupError)throw groupError;
      if(!group)throw new Error('Could not publish group.');
      Alert.alert('Group published','Your group purchase is now listed for members.',[{text:'View group',onPress:()=>router.replace({pathname:'/group-details',params:{id:group.id}})}]);
    }catch(err){
      setError(err instanceof Error?err.message:'We could not publish your group. Please try again.');
    }finally{
      setLoading(false);
    }
  };

  return <View style={s.page}>
    <View style={s.header}><Pressable onPress={()=>router.back()}><Ionicons name="chevron-back" size={22} color="#176344"/></Pressable><Text style={s.head}>Start a Group Purchase</Text><View style={{width:20}}/></View>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>
      <Text style={s.title}>List a bulk-buy offer</Text>
      <Text style={s.sub}>Add your seller and product details. Members can then contribute towards the group target.</Text>
      <TextInput value={business} onChangeText={setBusiness} placeholder="Business / seller name" placeholderTextColor="#89958A" style={s.input}/>
      <TextInput value={address} onChangeText={setAddress} placeholder="Business address or collection location" placeholderTextColor="#89958A" style={s.input}/>
      <Text style={s.fieldLabel}>Product name</Text>
      <TextInput
        value={product}
        onChangeText={value=>{setProduct(value);setProductImageUrl(null);setSelectedProduct(null);}}
        placeholder="Start typing, e.g. Rice or Vegetable oil"
        placeholderTextColor="#89958A"
        style={s.input}
        autoCapitalize="words"
      />
      {suggestions.length>0&&<View style={s.suggestions}>
        <Text style={s.suggestionHeading}>Suggested products</Text>
        {suggestions.map(item=><Pressable key={item.name} style={s.suggestion} onPress={()=>chooseProduct(item)}>
          <Image source={{uri:item.imageUrl}} style={s.suggestionImage} resizeMode="contain"/>
          <Text style={s.suggestionName}>{item.name}</Text>
          <Ionicons name="add-circle-outline" size={19} color="#176344"/>
        </Pressable>)}
      </View>}
      {!!productImageUrl&&<View style={s.selectedProduct}>
        <Image source={{uri:productImageUrl}} style={s.selectedImage} resizeMode="contain"/>
        <View style={{flex:1}}><Text style={s.selectedTitle}>{selectedProduct}</Text><Text style={s.selectedCaption}>Product image selected</Text></View>
        <Ionicons name="checkmark-circle" size={20} color="#21804D"/>
      </View>}
      <TextInput value={description} onChangeText={setDescription} placeholder="Product details (optional)" placeholderTextColor="#89958A" multiline style={[s.input,s.multiline]}/>
      <TextInput value={price} onChangeText={setPrice} placeholder="Price per unit (NGN)" placeholderTextColor="#89958A" keyboardType="decimal-pad" style={s.input}/>
      <TextInput value={target} onChangeText={setTarget} placeholder="Group target quantity" placeholderTextColor="#89958A" keyboardType="decimal-pad" style={s.input}/>
      <Text style={s.label}>Unit of measure</Text>
      <View style={s.units}>{['kg','litre','bag','unit'].map(x=><Pressable key={x} style={[s.unit,unit===x&&s.unitActive]} onPress={()=>setUnit(x)}><Text style={[s.unitText,unit===x&&s.unitTextActive]}>{x}</Text></Pressable>)}</View>
      {!!error&&<Text style={s.error}>{error}</Text>}
      <Text style={s.note}>Your listing is visible to signed-in members. Make sure the price, quantity and collection details are accurate before publishing.</Text>
      <Pressable style={s.button} disabled={loading} onPress={submit}>{loading?<ActivityIndicator color="#fff"/>:<Text style={s.buttonText}>Publish Group Purchase</Text>}</Pressable>
    </ScrollView>
  </View>;
}

const s=StyleSheet.create({
  page:{flex:1,backgroundColor:'#FFF3E6'},
  header:{height:53,paddingHorizontal:15,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
  head:{fontSize:12,fontWeight:'800',color:'#29372D'},
  content:{padding:18,paddingBottom:35},
  title:{fontSize:20,fontWeight:'900',color:'#27382D'},
  sub:{fontSize:11,color:'#788478',lineHeight:17,marginTop:6,marginBottom:16},
  fieldLabel:{fontSize:11,fontWeight:'900',color:'#29372D',marginBottom:7},
  input:{backgroundColor:'#fff',borderRadius:10,borderWidth:1,borderColor:'#E1E8DE',padding:13,fontSize:12,color:'#29372D',marginBottom:11,minHeight:45},
  multiline:{minHeight:78,textAlignVertical:'top'},
  suggestions:{backgroundColor:'#fff',borderWidth:1,borderColor:'#E1E8DE',borderRadius:12,padding:10,marginTop:-5,marginBottom:12},
  suggestionHeading:{fontSize:10,fontWeight:'900',color:'#788478',marginBottom:7},
  suggestion:{flexDirection:'row',alignItems:'center',gap:10,paddingVertical:7,borderBottomWidth:1,borderBottomColor:'#F0F2EC'},
  suggestionImage:{width:42,height:42,borderRadius:8,backgroundColor:'#F5F7F1'},
  suggestionName:{fontSize:12,fontWeight:'800',color:'#29372D',flex:1},
  selectedProduct:{flexDirection:'row',alignItems:'center',gap:10,backgroundColor:'#EAF3E8',borderRadius:10,padding:9,marginTop:-3,marginBottom:11},
  selectedImage:{width:48,height:48,backgroundColor:'#fff',borderRadius:8},
  selectedTitle:{fontSize:12,fontWeight:'900',color:'#29372D'},
  selectedCaption:{fontSize:10,color:'#647665',marginTop:3},
  label:{fontSize:11,fontWeight:'900',color:'#29372D',marginTop:5,marginBottom:8},
  units:{flexDirection:'row',gap:8},
  unit:{borderWidth:1,borderColor:'#C9D8C8',borderRadius:18,paddingHorizontal:16,paddingVertical:8},
  unitActive:{backgroundColor:'#176344',borderColor:'#176344'},
  unitText:{fontSize:10,color:'#47614E'},
  unitTextActive:{color:'#fff',fontWeight:'900'},
  error:{fontSize:10,color:'#B43E2D',marginTop:12},
  note:{fontSize:10,color:'#788478',lineHeight:16,marginTop:16},
  button:{backgroundColor:'#F7941D',borderRadius:10,padding:15,alignItems:'center',marginTop:17},
  buttonText:{color:'#fff',fontWeight:'900',fontSize:12}
});