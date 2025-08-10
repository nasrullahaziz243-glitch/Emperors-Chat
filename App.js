import React from 'react';
import { StyleSheet, Text, View, Pressable, Linking, Alert, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.title}>Emperor Chat</Text>
      <Text style={styles.sub}>Android test build starter</Text>

      <Pressable style={styles.btn} onPress={() => Alert.alert('Hello!', 'If you can see this on Android, the APK works.')}>
        <Text style={styles.btnTxt}>Test Button</Text>
      </Pressable>

      <Pressable style={[styles.btn, styles.ghost]} onPress={() => Linking.openURL('https://example.com')}>
        <Text style={styles.ghostTxt}>Open Download Page (placeholder)</Text>
      </Pressable>

      <Text style={styles.note}>
        Build this as an APK with EAS. You can rename the app later.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0b10', alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { color: '#fff', fontSize: 28, fontWeight: '800', marginBottom: 6 },
  sub: { color: '#b6b9c6', marginBottom: 16 },
  btn: { backgroundColor: '#2b7fff', paddingVertical: 14, paddingHorizontal: 18, borderRadius: 12, marginTop: 10 },
  btnTxt: { color: 'white', fontWeight: '700' },
  ghost: { backgroundColor: '#20242f' },
  ghostTxt: { color: '#9cf', fontWeight: '700' },
  note: { color: '#b6b9c6', marginTop: 16, textAlign: 'center' },
});
