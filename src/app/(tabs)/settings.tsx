
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Switch,
} from 'react-native';

import { router } from 'expo-router';

import {
  useAppSettings,
} from '../../context/AppSettingsContext';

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

  const {
    voiceAssistant,
    voiceResponse,
    soundEffects,
    vibration,
    darkTheme,

    setVoiceAssistant,
    setVoiceResponse,
    setSoundEffects,
    setVibration,
    setDarkTheme,

  } = useAppSettings();

  const toggleSettings = [
    {
      title: 'Voice Assistant',
      description: 'Enable or disable voice commands',
      value: voiceAssistant,
      onChange: setVoiceAssistant,
    },
    {
      title: 'Voice Response',
      description: 'Enable spoken responses',
      value: voiceResponse,
      onChange: setVoiceResponse,
    },
    {
      title: 'Sound Effects',
      description: 'Enable interaction sounds',
      value: soundEffects,
      onChange: setSoundEffects,
    },
    {
      title: 'Vibration',
      description: 'Enable vibration feedback',
      value: vibration,
      onChange: setVibration,
    },
    {
      title: 'Dark Theme',
      description: 'Enable dark appearance',
      value: darkTheme,
      onChange: setDarkTheme,
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.heading}>Settings</Text>

      <Text style={styles.subtitle}>
        Customize your JARVIS experience
      </Text>

      <Text style={styles.sectionTitle}>
        GENERAL SETTINGS
      </Text>

      {toggleSettings.map((item) => (

        <View key={item.title} style={styles.option}>

          <View style={styles.optionContent}>

            <Text style={styles.optionTitle}>
              {item.title}
            </Text>

            <Text style={styles.description}>
              {item.description}
            </Text>

          </View>

          <Switch
            value={item.value}
            onValueChange={item.onChange}
            trackColor={{
              false: '#334155',
              true: '#087EAA',
            }}
            thumbColor={
              item.value ? '#42D9FF' : '#CBD5E1'
            }
          />

        </View>

      ))}

      <Text style={styles.sectionTitle}>
        MORE SETTINGS
      </Text>

      {settingsOptions.map((item) => (

        <Pressable
          key={item.title}
          style={styles.option}
          onPress={() => router.push(item.route as any)}
        >

          <Text style={styles.icon}>
            {item.icon}
          </Text>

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

      <Text style={styles.footer}>
        JARVIS Assistant v1.0.0
      </Text>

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

  sectionTitle: {
    color: '#42D9FF',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginTop: 15,
    marginBottom: 14,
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

  footer: {
    color: '#526579',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 25,
    marginBottom: 30,
  },

});
