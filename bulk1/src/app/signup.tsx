import  { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function SignUpScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top Cream Section */}
      <View style={styles.topSection}>
        <Text style={styles.logo}>
          <Text style={styles.bulk}>Bulk</Text>
          <Text style={styles.share}>Share</Text>
        </Text>
      </View>

      {/* Green Section */}
      <View style={styles.greenSection}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Let’s get you started</Text>

          {/* Full Name */}
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#ccc"
            value={fullName}
            onChangeText={setFullName}
          />

          {/* Phone Number */}
          <View style={styles.inputRow}>
            <Text style={styles.flag}>🇳🇬</Text>
            <Text style={styles.code}>+234</Text>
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
            placeholder="Password"
            placeholderTextColor="#ccc"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {/* Confirm Password */}
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#ccc"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          {/* Terms & Conditions */}
          <Pressable
            style={styles.termsRow}
            onPress={() => setAgree(!agree)}
          >
            <View style={[styles.checkbox, agree && styles.checkboxChecked]} />
            <Text style={styles.termsText}>I agree to the Terms & Conditions</Text>
          </Pressable>

          {/* Sign Up Button */}
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Sign up</Text>
          </Pressable>

          {/* Already have account */}
          <View style={styles.loginRow}>
            <Text style={styles.alreadyText}>Already have an Account? </Text>
            <Pressable onPress={() => router.push('/loginpage')}>
              <Text style={styles.signIn}>Sign In</Text>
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
    height: 160,
    justifyContent: 'flex-end',
    paddingHorizontal: 25,
    paddingBottom: 15,
  },
  logo: {
    fontSize: 36,
    fontWeight: 'bold',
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
    borderTopRightRadius: 120,
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    color: '#ccc',
    marginBottom: 25,
    marginTop: 4,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    color: 'white',
    fontSize: 16,
    paddingVertical: 12,
    marginBottom: 18,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    marginBottom: 18,
    paddingBottom: 8,
  },
  flag: {
    fontSize: 18,
    marginRight: 6,
  },
  code: {
    color: 'white',
    fontSize: 16,
    marginRight: 10,
  },
  phoneInput: {
    flex: 1,
    color: 'white',
    fontSize: 16,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#F57C00',
  },
  termsText: {
    color: 'white',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#F5A623',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 25,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 40,
  },
  alreadyText: {
    color: '#ccc',
  },
  signIn: {
    color: 'white',
    fontWeight: '600',
  },
});