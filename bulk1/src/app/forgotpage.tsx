import  { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState('');

  const handleReset = () => {
    
    alert('Reset link sent!');
    router.back();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>Forgot Password</Text>
      <Text style={styles.subtitle}>
        Enter your phone number and we’ll send you a reset code
      </Text>

      {/* Phone Input */}
      <View style={styles.inputRow}>
        <Text style={styles.code}>+234</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Phone Number"
          placeholderTextColor="#ccc"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
      </View>

      {/* Send Button */}
      <Pressable style={styles.button} onPress={handleReset}>
        <Text style={styles.buttonText}>Send Reset Code</Text>
      </Pressable>

      {/* Back to Login */}
      <Pressable onPress={() => router.back()}>
        <Text style={styles.backText}>Back to Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B5E20',
    paddingHorizontal: 25,
    paddingTop: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  subtitle: {
    color: '#ccc',
    fontSize: 15,
    marginBottom: 40,
    lineHeight: 22,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    marginBottom: 40,
    paddingBottom: 10,
  },
  code: {
    color: 'white',
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: 'white',
    fontSize: 16,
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
    fontSize: 17,
    fontWeight: '600',
  },
  backText: {
    color: '#ccc',
    textAlign: 'center',
    textDecorationLine: 'underline',
    fontSize: 15,
  },
})