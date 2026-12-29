
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {

  const [isListening, setIsListening] = useState(false);

  const handleMicPress = () => {
    setIsListening(!isListening);
  };

  return (

    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="light-content" />

      {/* Header */}

      <View style={styles.header}>

        <Text style={styles.logo}>
          J.A.R.V.I.S
        </Text>

        <Text style={styles.subtitle}>
          PERSONAL VOICE ASSISTANT
        </Text>

      </View>

      {/* System Status */}

      <View style={styles.statusContainer}>

        <View
          style={[
            styles.statusDot,
            isListening && styles.activeDot,
          ]}
        />

        <Text style={styles.statusText}>
          {isListening ? 'LISTENING...' : 'SYSTEM ONLINE'}
        </Text>

      </View>

      {/* Main Assistant Section */}

      <View style={styles.main}>

        <Text style={styles.greeting}>
          Hello, I'm JARVIS.
        </Text>

        <Text style={styles.instruction}>
          {isListening
            ? 'I am listening. Speak your command.'
            : 'How can I help you today?'}
        </Text>

        {/* Microphone Button */}

        <Pressable
          onPress={handleMicPress}
          style={[
            styles.micButton,
            isListening && styles.micActive,
          ]}
        >

          <Text style={styles.micIcon}>
            {isListening ? '■' : '🎙'}
          </Text>

        </Pressable>

        <Text style={styles.micLabel}>
          {isListening ? 'TAP TO STOP' : 'TAP TO SPEAK'}
        </Text>

      </View>

      {/* Suggested Commands */}

      <View style={styles.commandCard}>

        <Text style={styles.cardTitle}>
          TRY SAYING
        </Text>

        <Text style={styles.command}>
          "Open YouTube"
        </Text>

        <Text style={styles.command}>
          "Open Camera"
        </Text>

        <Text style={styles.command}>
          "What time is it?"
        </Text>

      </View>

      {/* Footer */}

      <Text style={styles.footer}>
        JARVIS PERSONAL ASSISTANT • VERSION 1.0
      </Text>

    </SafeAreaView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#07111F',
    paddingHorizontal: 24,
  },

  header: {
    alignItems: 'center',
    marginTop: 25,
  },

  logo: {
    color: '#42D9FF',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 5,
  },

  subtitle: {
    color: '#8295A8',
    fontSize: 10,
    letterSpacing: 3,
    marginTop: 8,
  },

  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 35,
  },

  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 10,
    backgroundColor: '#36D399',
    marginRight: 9,
  },

  activeDot: {
    backgroundColor: '#42D9FF',
  },

  statusText: {
    color: '#A9C1D5',
    fontSize: 12,
    letterSpacing: 2,
  },

  main: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  greeting: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '700',
  },

  instruction: {
    color: '#91A5B8',
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },

  micButton: {
    width: 150,
    height: 150,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#42D9FF',
    backgroundColor: '#102B42',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 45,
    elevation: 12,
  },

  micActive: {
    backgroundColor: '#164C64',
    borderColor: '#FFFFFF',
  },

  micIcon: {
    fontSize: 55,
    color: '#FFFFFF',
  },

  micLabel: {
    color: '#42D9FF',
    fontSize: 12,
    letterSpacing: 3,
    marginTop: 22,
  },

  commandCard: {
    backgroundColor: '#102033',
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },

  cardTitle: {
    color: '#42D9FF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 14,
  },

  command: {
    color: '#D5E4F0',
    fontSize: 14,
    marginBottom: 10,
  },

  footer: {
    color: '#60778B',
    fontSize: 9,
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: 1,
  },

});
