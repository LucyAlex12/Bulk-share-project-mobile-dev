import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function Welcomepage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top screen Section */}
      <View style={styles.topSection}>
        <Text style={styles.logo}>
          <Text style={styles.bulk}>Bulk</Text>
          <Text style={styles.share}>Share</Text>
        </Text>
      </View>

      {/* Green Curved Section */}
      <View style={styles.greenSection}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.welcome}>Welcome Back!</Text>
          <Text style={styles.subtitle}>Let's Organize your Calendar</Text>

          {/* Phone Number */}
          <View style={styles.inputRow}>
            <View style={styles.flagBox}>
              <Text style={styles.flag}>🇳🇬</Text>
              <Text style={styles.code}>+234</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              placeholder="Enter Phone Number"
              placeholderTextColor="#ccc"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          {/* Password */}
          <TextInput
            style={styles.input}
            placeholder="Enter Password"
            placeholderTextColor="#ccc"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {/* Remember Me & Forgot Password */}
          <View style={styles.row}>
            <Pressable
         style={styles.rememberRow}
         onPress={() => setRememberMe(!rememberMe)}>
      <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]} />
      <Text style={styles.rememberText}>Remember me</Text>
       </Pressable>

        <Pressable onPress={() => router.push('/forgotpage')}>
           <Text style={styles.forgot}>Forgot Password?</Text>
          </Pressable>
          </View>

          {/* Login Button */}
          <Pressable
        style={styles.loginButton}
        onPress={() => router.push('/tabs/home')}
      >
        <Text style={styles.loginText}>
          log in
        </Text>
      </Pressable>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.or}>or</Text>
            <View style={styles.line} />
          </View>

          {/* Google */}
           <Pressable
        style={styles.socialButton}
        onPress={() => router.push('/google')}
      >
        <Text style={styles.socialText}>
          continue with Google
        </Text>
      </Pressable>

          {/* Apple */}
         <Pressable
        style={styles.socialButton}
        onPress={() => router.push('/apple')}
      >
        <Text style={styles.socialText}>
          continue with Apple
        </Text>
      </Pressable>

          {/* Sign Up */}
          <View style={styles.signupRow}>
            <Text style={styles.noAccount}>Don't have an account? </Text>
            <Pressable style={styles.socialButton}>
          <Pressable onPress={() => router.push('/signup')}>
           <Text style={styles.signup}>Sign up</Text>
          </Pressable>
          </Pressable>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4E8',
  },
  topSection: {
    height: 180,
    justifyContent: 'flex-end',
    paddingHorizontal: 25,
    paddingBottom: 20,
  },
  logo: {
    fontSize: 38,
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: '#F5A623',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 25,
  },
  
  forgot: {
  color: '#E0E0E0',
  fontSize: 14,
  textDecorationLine: 'underline',
},

  bulk: {
    color: '#2E7D32',
  },
  share: {
    color: '#F57C00',
  },
  greenSection: {
    flex: 1,
    backgroundColor: '#1B5E20',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 120,
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  welcome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    color: '#ccc',
    marginBottom: 25,
    marginTop: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    marginBottom: 20,
    paddingBottom: 8,
  },
  flagBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  flag: {
    fontSize: 18,
    marginRight: 6,
  },
  code: {
    color: 'white',
    fontSize: 16,
  },
  phoneInput: {
    flex: 1,
    color: 'white',
    fontSize: 16,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    color: 'white',
    fontSize: 16,
    paddingVertical: 12,
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: '#F57C00',
  },
  rememberText: {
    color: 'white',
    fontSize: 14,
  },
  
  
  loginButton: {
    backgroundColor: '#F5A623',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 25,
  },
  loginText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#4CAF50',
  },
  or: {
    color: '#ccc',
    marginHorizontal: 10,
  },
  socialButton: {
    borderWidth: 1,
    borderColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 12,
  },
  socialText: {
    color: 'white',
    fontSize: 16,
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  noAccount: {
    color: '#ccc',
  },
  signup: {
    color: '#4CAF50',
    fontWeight: '600',
  },
})