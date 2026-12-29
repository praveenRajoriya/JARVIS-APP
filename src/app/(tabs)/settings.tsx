
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

import { router } from 'expo-router';

const settingsOptions = [
  {
    title: 'Permissions',
    description: 'Manage microphone and device permissions',
    icon: '🔐',
    route: '/permissions',
  },
  {
    title: 'Commands',
    description: 'Explore all available voice commands',
    icon: '🎙️',
    route: '/commands',
  },
  {
    title: 'Profile',
    description: 'Manage your profile',
    icon: '👤',
    route: '/profile',
  },
  {
    title: 'About JARVIS',
    description: 'Learn more about your assistant',
    icon: '🤖',
    route: '/about',
  },
];

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Settings</Text>
      <Text style={styles.subtitle}>
        Customize your JARVIS experience
      </Text>

      {settingsOptions.map((item) => (
        <Pressable
          key={item.title}
          style={styles.option}
          onPress={() => router.push(item.route as any)}
        >
          <Text style={styles.icon}>{item.icon}</Text>

          <View style={styles.optionContent}>
            <Text style={styles.optionTitle}>
              {item.title}
            </Text>

            <Text style={styles.description}>
              {item.description}
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07111F',
    padding: 20,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 25,
  },
  subtitle: {
    color: '#8295A8',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 25,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#102338',
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  icon: {
    fontSize: 25,
    marginRight: 14,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    color: '#8295A8',
    fontSize: 12,
    marginTop: 5,
  },
  arrow: {
    color: '#42D9FF',
    fontSize: 28,
  },
});
