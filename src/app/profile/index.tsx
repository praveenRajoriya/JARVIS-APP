
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>MY PROFILE</Text>

        <Text style={styles.subtitle}>
          Manage your JARVIS experience
        </Text>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>U</Text>
          </View>

          <Text style={styles.name}>JARVIS USER</Text>
          <Text style={styles.role}>Personal Assistant User</Text>

          <View style={styles.status}>
            <View style={styles.dot} />
            <Text style={styles.statusText}>Active User</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>ACCOUNT INFORMATION</Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Username</Text>
            <Text style={styles.value}>JARVIS USER</Text>
          </View>

          <View style={styles.line} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Account Type</Text>
            <Text style={styles.value}>Standard</Text>
          </View>

          <View style={styles.line} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Application</Text>
            <Text style={styles.value}>JARVIS</Text>
          </View>

          <View style={styles.line} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Version</Text>
            <Text style={styles.value}>1.0.0</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>ABOUT YOUR ACCOUNT</Text>

        <View style={styles.infoCard}>
          <Text style={styles.description}>
            Your JARVIS profile represents your personal
            assistant account. You can customize your
            experience through the Settings screen.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            POWERED BY JARVIS
          </Text>
          <Text style={styles.footerVersion}>
            Version 1.0.0
          </Text>
        </View>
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
  profileCard: {
    backgroundColor: '#10243A',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#153C56',
    borderWidth: 2,
    borderColor: '#42D9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#42D9FF',
    fontSize: 42,
    fontWeight: 'bold',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15,
    letterSpacing: 2,
  },
  role: {
    color: '#8295A8',
    fontSize: 13,
    marginTop: 6,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    backgroundColor: '#173B38',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#42E6A4',
    marginRight: 8,
  },
  statusText: {
    color: '#42E6A4',
    fontSize: 12,
  },
  sectionTitle: {
    color: '#42D9FF',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#10243A',
    borderRadius: 14,
    padding: 17,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  label: {
    color: '#8295A8',
    fontSize: 13,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  line: {
    height: 1,
    backgroundColor: '#1B3B54',
  },
  description: {
    color: '#D0DCE8',
    fontSize: 14,
    lineHeight: 23,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 25,
  },
  footerText: {
    color: '#42D9FF',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  footerVersion: {
    color: '#8295A8',
    fontSize: 11,
    marginTop: 8,
  },
});
