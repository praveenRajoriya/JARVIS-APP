
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>ABOUT JARVIS</Text>

        <Text style={styles.subtitle}>
          Your Personal Voice Assistant
        </Text>

        <View style={styles.logoContainer}>
          <Text style={styles.logo}>J</Text>
          <Text style={styles.logoName}>J.A.R.V.I.S</Text>
          <Text style={styles.logoSubtitle}>
            JUST A RATHER VERY INTELLIGENT SYSTEM
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>What is JARVIS?</Text>
          <Text style={styles.description}>
            JARVIS is a personal Android voice assistant
            designed to make everyday mobile tasks easier.
            You can interact with your phone using voice
            commands and perform different actions quickly.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Features</Text>

          {[
            'Voice command recognition',
            'Open Android applications',
            'YouTube search',
            'Camera access',
            'Phone calling',
            'WhatsApp integration',
            'Personalized settings',
          ].map((feature, index) => (
            <Text key={index} style={styles.feature}>
              ✦  {feature}
            </Text>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Technology Used</Text>
          <Text style={styles.tech}>
            • React Native
          </Text>
          <Text style={styles.tech}>
            • Expo
          </Text>
          <Text style={styles.tech}>
            • TypeScript
          </Text>
          <Text style={styles.tech}>
            • Android Native APIs
          </Text>
        </View>

        <View style={styles.versionCard}>
          <Text style={styles.version}>JARVIS v1.0.0</Text>
          <Text style={styles.versionText}>
            Developed with ❤️
          </Text>
          <Text style={styles.versionText}>
            Your Personal Smart Assistant
          </Text>
        </View>

        <Text style={styles.footer}>
          © 2026 JARVIS. All Rights Reserved.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07111F',
    paddingHorizontal: 18,
    paddingTop: 55,
  },
  heading: {
    color: '#42D9FF',
    fontSize: 25,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  subtitle: {
    color: '#8295A8',
    fontSize: 14,
    marginTop: 8,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: 35,
  },
  logo: {
    color: '#42D9FF',
    fontSize: 75,
    fontWeight: 'bold',
  },
  logoName: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    letterSpacing: 5,
    marginTop: 8,
  },
  logoSubtitle: {
    color: '#8295A8',
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 8,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#10243A',
    borderRadius: 14,
    padding: 17,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  cardTitle: {
    color: '#42D9FF',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    color: '#D0DCE8',
    fontSize: 14,
    lineHeight: 23,
  },
  feature: {
    color: '#D0DCE8',
    fontSize: 14,
    marginVertical: 6,
  },
  tech: {
    color: '#D0DCE8',
    fontSize: 14,
    marginVertical: 5,
  },
  versionCard: {
    alignItems: 'center',
    padding: 22,
  },
  version: {
    color: '#42D9FF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  versionText: {
    color: '#8295A8',
    fontSize: 12,
    marginTop: 8,
  },
  footer: {
    color: '#536A80',
    textAlign: 'center',
    fontSize: 11,
    marginBottom: 25,
  },
});

