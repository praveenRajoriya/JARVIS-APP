
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Linking,
  Platform,
  PermissionsAndroid,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function PermissionsScreen() {
  const [microphoneGranted, setMicrophoneGranted] = useState(false);
  const [loading, setLoading] = useState(false);

  const checkMicrophonePermission = async () => {
    if (Platform.OS !== 'android') {
      setMicrophoneGranted(true);
      return;
    }

    try {
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
      );

      setMicrophoneGranted(granted);
    } catch (error) {
      console.log('Permission check error:', error);
    }
  };

  useEffect(() => {
    checkMicrophonePermission();
  }, []);

  const requestMicrophonePermission = async () => {
    if (Platform.OS !== 'android') return;

    try {
      setLoading(true);

      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message:
            'JARVIS needs microphone access to listen to your voice commands.',
          buttonPositive: 'Allow',
          buttonNegative: 'Deny',
        }
      );

      setMicrophoneGranted(
        result === PermissionsAndroid.RESULTS.GRANTED
      );
    } catch (error) {
      console.log('Permission request error:', error);
    } finally {
      setLoading(false);
    }
  };

  const openAppSettings = () => {
    Linking.openSettings();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Permissions</Text>

        <Text style={styles.subtitle}>
          Manage permissions required by JARVIS.
        </Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.icon}>🎤</Text>

            <View style={styles.info}>
              <Text style={styles.cardTitle}>Microphone</Text>
              <Text style={styles.description}>
                Required for voice commands and speech recognition.
              </Text>
            </View>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Status</Text>

            <Text
              style={[
                styles.status,
                {
                  color: microphoneGranted
                    ? '#36D399'
                    : '#FF6464',
                },
              ]}
            >
              {microphoneGranted ? 'Granted' : 'Not granted'}
            </Text>
          </View>

          <Pressable
            style={styles.button}
            onPress={requestMicrophonePermission}
            disabled={loading || microphoneGranted}
          >
            <Text style={styles.buttonText}>
              {microphoneGranted
                ? 'Permission Granted'
                : loading
                ? 'Requesting...'
                : 'Grant Permission'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>App Settings</Text>

          <Text style={styles.description}>
            Open Android settings to manage JARVIS permissions
            manually.
          </Text>

          <Pressable
            style={styles.secondaryButton}
            onPress={openAppSettings}
          >
            <Text style={styles.buttonText}>
              Open App Settings
            </Text>
          </Pressable>
        </View>

        <Text style={styles.note}>
          Some permissions may require you to restart JARVIS
          after changing them.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07111F',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#42D9FF',
    marginBottom: 8,
  },
  subtitle: {
    color: '#8295A8',
    fontSize: 14,
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#102238',
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 30,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  description: {
    color: '#8295A8',
    fontSize: 13,
    lineHeight: 20,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 16,
  },
  statusLabel: {
    color: '#8295A8',
    fontSize: 14,
  },
  status: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#087FA5',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#1B3B54',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  note: {
    color: '#8295A8',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 19,
  },
});
