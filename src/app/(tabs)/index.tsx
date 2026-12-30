
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  StatusBar,
  TextInput,
  Keyboard,
} from 'react-native';

import * as Speech from 'expo-speech';

import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from 'expo-speech-recognition';

import { processCommand } from '../../features/commands/commandProcessor';
import { executeCommand } from '../../features/commands/commandExecutor';
import { useAppSettings } from '../../context/AppSettingsContext';

export default function HomeScreen() {
  const {
    voiceAssistant,
    voiceResponse,
  } = useAppSettings();

  const [isListening, setIsListening] = useState(false);
  const [command, setCommand] = useState('');
  const [response, setResponse] = useState(
    'Hello! I am JARVIS. How can I help you?'
  );

  // Stop microphone when Voice Assistant is disabled
  useEffect(() => {
    if (!voiceAssistant) {
      ExpoSpeechRecognitionModule.stop();
      setIsListening(false);
      setResponse('Voice Assistant is disabled. Enable it in Settings.');
    }
  }, [voiceAssistant]);

  // Stop spoken response when Voice Response is disabled
  useEffect(() => {
    if (!voiceResponse) {
      Speech.stop();
    }
  }, [voiceResponse]);

  // Execute typed and spoken commands
  const runCommand = async (text: string) => {
    if (!text.trim()) {
      setResponse('Please enter a command first.');
      return;
    }

    const result = processCommand(text);

    setCommand('');
    Keyboard.dismiss();

    setResponse(result.message);

    const executionMessage = await executeCommand(result);

    setResponse(executionMessage);

    // Speak only when Voice Response is enabled
    if (voiceResponse) {
      Speech.speak(executionMessage, {
        language: 'en-IN',
        rate: 0.95,
        pitch: 1.0,
      });
    }
  };

  // Typed command handler
  const handleSend = async () => {
    await runCommand(command);
  };

  // Speech recognition started
  useSpeechRecognitionEvent('start', () => {
    setIsListening(true);
    setResponse('JARVIS is listening. Speak now...');
  });

  // Speech recognition stopped
  useSpeechRecognitionEvent('end', () => {
    setIsListening(false);
  });

  // Receive recognized speech
  useSpeechRecognitionEvent('result', (event) => {
    if (!voiceAssistant) return;

    const transcript = event.results[0]?.transcript;

    if (!transcript) return;

    setCommand(transcript);

    if (event.isFinal) {
      void runCommand(transcript);
    }
  });

  // Speech recognition errors
  useSpeechRecognitionEvent('error', (event) => {
    if (event.error === 'no-speech') {
      console.log('No speech detected. Try speaking again.');
    } else {
      console.error('SPEECH RECOGNITION ERROR:', event.error);
    }

    setIsListening(false);
    setResponse(`Voice recognition error: ${event.error}`);
  });

  // Start or stop voice recognition
  const handleMicPress = async () => {
    try {
      // Check Voice Assistant setting
      if (!voiceAssistant) {
        setResponse(
          'Voice Assistant is disabled. Enable it from Settings.'
        );
        return;
      }

      if (isListening) {
        ExpoSpeechRecognitionModule.stop();
        return;
      }

      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        setResponse(
          'Microphone permission is required. Please allow microphone access.'
        );
        return;
      }

      setCommand('');

      Speech.stop();

      ExpoSpeechRecognitionModule.start({
        lang: 'en-IN',
        interimResults: true,
        maxAlternatives: 1,
        continuous: false,
      });

    } catch (error) {
      console.error('MICROPHONE ERROR:', error);

      setIsListening(false);
      setResponse('Unable to start voice recognition.');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>J.A.R.V.I.S</Text>
            <Text style={styles.subtitle}>
              YOUR PERSONAL ASSISTANT
            </Text>
          </View>

          <Text style={styles.robot}>🤖</Text>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.greeting}>
            Hello, Praveen!
          </Text>

          <Text style={styles.question}>
            How can I help you today?
          </Text>
        </View>

        <View style={styles.statusContainer}>
          <View
            style={[
              styles.statusDot,
              isListening && styles.listeningDot,
            ]}
          />

          <Text style={styles.statusText}>
            {!voiceAssistant
              ? 'Voice Assistant Disabled'
              : isListening
                ? 'Listening...'
                : 'System Ready'}
          </Text>
        </View>

        <View style={styles.micSection}>
          <Pressable
            onPress={handleMicPress}
            style={[
              styles.micButton,
              isListening && styles.micActive,
              !voiceAssistant && styles.micDisabled,
            ]}
          >
            <Text style={styles.micIcon}>🎙️</Text>
          </Pressable>

          <Text style={styles.micTitle}>
            {!voiceAssistant
              ? 'Voice Assistant Disabled'
              : isListening
                ? 'JARVIS is listening'
                : 'Tap to speak'}
          </Text>

          <Text style={styles.micSubtitle}>
            {!voiceAssistant
              ? 'Enable Voice Assistant in Settings.'
              : isListening
                ? 'Speak your command clearly.'
                : 'Your commands, my actions.'}
          </Text>
        </View>

        <View style={styles.responseContainer}>
          <Text style={styles.responseLabel}>
            JARVIS RESPONSE
          </Text>

          <Text style={styles.responseText}>
            {response}
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a command..."
            placeholderTextColor="#8295A8"
            value={command}
            onChangeText={setCommand}
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />

          <Pressable
            style={styles.sendButton}
            onPress={handleSend}
          >
            <Text style={styles.sendText}>➤</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>
          TRY SAYING
        </Text>

        {[
          'Hello Jarvis',
          'Open YouTube',
          'Open Camera',
          'What time is it?',
          'Help',
        ].map((item) => (
          <Pressable
            key={item}
            style={styles.commandCard}
            onPress={() => setCommand(item)}
          >
            <Text style={styles.commandIcon}>✦</Text>
            <Text style={styles.commandText}>{item}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07111F',
    paddingHorizontal: 22,
  },
  header: {
    marginTop: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#42D9FF',
    fontSize: 25,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  subtitle: {
    color: '#8295A8',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 5,
  },
  robot: {
    fontSize: 30,
  },
  welcome: {
    marginTop: 40,
  },
  greeting: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  question: {
    color: '#8295A8',
    fontSize: 15,
    marginTop: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 35,
    gap: 8,
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#42D9FF',
  },
  listeningDot: {
    backgroundColor: '#00FF99',
  },
  statusText: {
    color: '#A9C4D8',
    fontSize: 13,
  },
  micSection: {
    alignItems: 'center',
    marginTop: 25,
  },
  micButton: {
    width: 155,
    height: 155,
    borderRadius: 80,
    backgroundColor: '#102C43',
    borderWidth: 2,
    borderColor: '#42D9FF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 12,
  },
  micActive: {
    backgroundColor: '#164C4A',
    borderColor: '#00FF99',
  },
  micDisabled: {
    opacity: 0.45,
  },
  micIcon: {
    fontSize: 55,
  },
  micTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
    marginTop: 22,
  },
  micSubtitle: {
    color: '#8295A8',
    fontSize: 12,
    marginTop: 7,
  },
  responseContainer: {
    marginTop: 25,
    padding: 16,
    backgroundColor: '#102338',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  responseLabel: {
    color: '#42D9FF',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 9,
  },
  responseText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 22,
  },
  inputContainer: {
    flexDirection: 'row',
    marginTop: 25,
    backgroundColor: '#102338',
    borderRadius: 13,
    alignItems: 'center',
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  input: {
    flex: 1,
    height: 52,
    color: '#FFFFFF',
    fontSize: 14,
  },
  sendButton: {
    padding: 10,
  },
  sendText: {
    color: '#42D9FF',
    fontSize: 22,
  },
  sectionTitle: {
    color: '#8295A8',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 30,
    marginBottom: 15,
  },
  commandCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#102338',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1B3B54',
  },
  commandIcon: {
    color: '#42D9FF',
    fontSize: 17,
    marginRight: 12,
  },
  commandText: {
    color: '#D7E5F2',
    fontSize: 14,
  },
});
