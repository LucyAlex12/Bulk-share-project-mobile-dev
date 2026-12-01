import {router} from "expo-router";
import {
  ImageBackground,
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';

export default function SplashScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('../../assets/images/market.png')} 
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />

      
      <View style={styles.overlay}>
        
        {/* Basket Icon */}
        <Image
          source={require('../../assets/images/basket3.png')} 
          style={styles.basket}
          resizeMode="contain"
        />

        {/* BulkShare Logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.bulk}>Bulk</Text>
          <Text style={styles.share}>Share</Text>
        </View>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Foodstuff Group-Buying &{'\n'}Sharing Platform
        </Text>

        {/* Get Started Button */}
        <Pressable
        style={styles.button}
        onPress={() => router.push('/welcomepage')}
      >
        <Text style={styles.buttonText}>
          Get Started
        </Text>
      </Pressable>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width:'100%',
    height:'100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop:80,
    width:'100%',

  },
  basket: {
    width: 200,
    height: 200,
    marginBottom: 5,
  },
  logoContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  bulk: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2E7D32', // green
  },
  share: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#F57C00', // orange
  },
  subtitle: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 50,
  },
  button: {
    backgroundColor: '#F5A623',
    paddingVertical: 16,
    paddingHorizontal: 80,
    borderRadius: 30,
    position: 'absolute',
    bottom: 60,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});