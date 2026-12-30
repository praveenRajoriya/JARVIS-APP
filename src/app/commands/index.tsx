
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

const commandCategories = [
  {
    title: 'YouTube',
    icon: '▶️',
    commands: [
      'Open YouTube',
      'Search Kesariya on YouTube',
      'Play music on YouTube',
    ],
  },
  {
    title: 'WhatsApp',
    icon: '💬',
    commands: [
      'Open WhatsApp',
      'Send message to Rahul',
      'Call Rahul on WhatsApp',
    ],
  },
  {
    title: 'Camera',
    icon: '📷',
    commands: [
      'Open camera',
      'Take a photo',
    ],
  },
  {
    title: 'Calling',
    icon: '📞',
    commands: [
      'Call Rahul',
      'Call Mom',
      'Open contacts',
    ],
  },
  {
    title: 'Applications',
    icon: '📱',
    commands: [
      'Open Chrome',
      'Open Google',
      'Open Settings',
    ],
  },
];

export default function CommandsScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>JARVIS COMMANDS</Text>

        <Text style={styles.subtitle}>
          Explore the commands you can speak to JARVIS.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>How to use</Text>
          <Text style={styles.infoText}>
            Open the Home screen, tap the microphone
            button and speak a command clearly.
          </Text>
        </View>

        {commandCategories.map((category, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.icon}>{category.icon}</Text>
              <Text style={styles.categoryTitle}>
                {category.title}
              </Text>
            </View>

            {category.commands.map((command, commandIndex) => (
              <View key={commandIndex} style={styles.commandRow}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.commandText}>
                  "{command}"
                </Text>
              </View>
            ))}
          </View>
        ))}

        <Text style={styles.footer}>
          JARVIS - Your Personal Voice Assistant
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
    marginBottom: 22,
  },
  infoCard: {
    backgroundColor: '#10243A',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  infoTitle: {
    color: '#42D9FF',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  infoText: {
    color: '#D0DCE8',
    fontSize: 14,
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#10243A',
    borderRadius: 14,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 23,
    marginRight: 10,
  },
  categoryTitle: {
    color: '#42D9FF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  commandRow: {
    flexDirection: 'row',
    marginTop: 9,
    alignItems: 'center',
  },
  bullet: {
    color: '#42D9FF',
    fontSize: 20,
    marginRight: 10,
  },
  commandText: {
    color: '#E0EAF3',
    fontSize: 14,
  },
  footer: {
    color: '#8295A8',
    textAlign: 'center',
    marginVertical: 25,
    fontSize: 12,
  },
});
