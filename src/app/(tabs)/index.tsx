
import React, { useState, useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  StatusBar,
  TextInput,
  Keyboard,
  Animated,
  Easing,
} from 'react-native';

import * as Speech from 'expo-speech';

import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from 'expo-speech-recognition';

import {
  processCommand,
} from '../../features/commands/commandProcessor';

import {
  executeCommand,
} from '../../features/commands/commandExecutor';

import {
  useAppSettings,
} from '../../context/AppSettingsContext';

const COLORS = {
  background: '#050B16',
  card: '#0D1A2B',
  cyan: '#42D9FF',
  blue: '#247BFF',
  white: '#FFFFFF',
  muted: '#8295A8',
  green: '#00F5A0',
};

const suggestions = [
  { icon: '✦', title: 'Hello Jarvis', subtitle: 'Say hello' },
  { icon: '▶', title: 'Open YouTube', subtitle: 'Launch YouTube' },
  { icon: '◉', title: 'Open Camera', subtitle: 'Launch camera' },
  { icon: '◷', title: 'What time is it?', subtitle: 'Get current time' },
  { icon: '⌘', title: 'Help', subtitle: 'Explore commands' },
];

export default function HomeScreen() {
  const { voiceAssistant, voiceResponse } = useAppSettings();

  const [isListening, setIsListening] = useState(false);
  const [command, setCommand] = useState('');
  const [response, setResponse] = useState(
    'Hello! I am JARVIS. How can I help you?'
  );

  const [isProcessing, setIsProcessing] = useState(false);

  // Animation values
  const pulse1 = useRef(new Animated.Value(0)).current;
  const pulse2 = useRef(new Animated.Value(0)).current;
  const orbScale = useRef(new Animated.Value(1)).current;
  const glowOpacity = useRef(new Animated.Value(0.5)).current;
  const micScale = useRef(new Animated.Value(1)).current;

  const waveValues = useRef(
    Array.from({ length: 9 }, () => new Animated.Value(0.2))
  ).current;

  // Start continuous animations
  useEffect(() => {
    const createPulse = (value: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(value, {
            toValue: 1,
            duration: 1800,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      );
    };

    const pulseAnimation1 = createPulse(pulse1, 0);
    const pulseAnimation2 = createPulse(pulse2, 900);

    const orbAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(orbScale, {
          toValue: 1.07,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(orbScale, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    const glowAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(glowOpacity, {
          toValue: 0.4,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    );

    const waveAnimations = waveValues.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 90),
          Animated.timing(value, {
            toValue: 1,
            duration: 350 + index * 35,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: false,
          }),
          Animated.timing(value, {
            toValue: 0.2,
            duration: 350 + index * 35,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: false,
          }),
        ])
      )
    );

    pulseAnimation1.start();
    pulseAnimation2.start();
    orbAnimation.start();
    glowAnimation.start();
    waveAnimations.forEach(animation => animation.start());

    return () => {
      pulseAnimation1.stop();
      pulseAnimation2.stop();
      orbAnimation.stop();
      glowAnimation.stop();
      waveAnimations.forEach(animation => animation.stop());
    };
  }, []);

  // Stop microphone when Voice Assistant is disabled
  useEffect(() => {
    if (!voiceAssistant) {
      ExpoSpeechRecognitionModule.stop();
      setIsListening(false);
      setResponse(
        'Voice Assistant is disabled. Enable it in Settings.'
      );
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

    try {
      setIsProcessing(true);

      const result = processCommand(text);

      setCommand('');
      Keyboard.dismiss();

      setResponse(result.message);

      const executionMessage = await executeCommand(result);

      setResponse(executionMessage);

      if (voiceResponse) {
        Speech.speak(executionMessage, {
          language: 'en-IN',
          rate: 0.95,
          pitch: 1.0,
        });
      }
    } catch (error) {
      console.error('COMMAND ERROR:', error);
      setResponse('Something went wrong while executing your command.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSend = async () => {
    await runCommand(command);
  };

  // Speech recognition events
  useSpeechRecognitionEvent('start', () => {
    setIsListening(true);
    setResponse('JARVIS is listening. Speak now...');
  });

  useSpeechRecognitionEvent('end', () => {
    setIsListening(false);
  });

  useSpeechRecognitionEvent('result', (event) => {
    if (!voiceAssistant) return;

    const transcript = event.results[0]?.transcript;

    if (!transcript) return;

    setCommand(transcript);

    if (event.isFinal) {
      void runCommand(transcript);
    }
  });

  useSpeechRecognitionEvent('error', (event) => {
    console.error('SPEECH RECOGNITION ERROR:', event.error);

    setIsListening(false);
    setResponse(`Voice recognition error: ${event.error}`);
  });

  // Start or stop microphone
  const handleMicPress = async () => {
    try {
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

  // Microphone button press animation
  const handleMicPressIn = () => {
    Animated.spring(micScale, {
      toValue: 0.92,
      useNativeDriver: true,
    }).start();
  };

  const handleMicPressOut = () => {
    Animated.spring(micScale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  const getPulseStyle = (value: Animated.Value) => ({
    opacity: value.interpolate({
      inputRange: [0, 1],
      outputRange: [0.55, 0],
    }),
    transform: [
      {
        scale: value.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.8],
        }),
      },
    ],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Background decoration */}
      <View style={styles.backgroundCircleOne} />
      <View style={styles.backgroundCircleTwo} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <View style={styles.logoRow}>
              <View style={styles.logoIcon}>
                <Text style={styles.logoIconText}>J</Text>
              </View>

              <Text style={styles.logo}>J.A.R.V.I.S</Text>
            </View>

            <Text style={styles.subtitle}>
              YOUR PERSONAL AI ASSISTANT
            </Text>
          </View>

          <View style={styles.headerStatus}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>ONLINE</Text>
          </View>
        </View>

        {/* WELCOME */}
        <View style={styles.welcome}>
          <Text style={styles.greeting}>
            Hello, Praveen 👋
          </Text>

          <Text style={styles.question}>
            What can I do for you today?
          </Text>
        </View>

        {/* SYSTEM STATUS */}
        <View style={styles.statusCard}>
          <View style={styles.statusLeft}>
            <View
              style={[
                styles.statusDot,
                isListening && styles.activeStatusDot,
              ]}
            />

            <Text style={styles.statusText}>
              {!voiceAssistant
                ? 'VOICE ASSISTANT DISABLED'
                : isListening
                  ? 'LISTENING TO YOUR VOICE'
                  : isProcessing
                    ? 'PROCESSING COMMAND'
                    : 'SYSTEM READY'}
            </Text>
          </View>

          <Text style={styles.statusVersion}>V1.0</Text>
        </View>

        {/* AI CORE */}
        <View style={styles.aiSection}>

          <View style={styles.orbContainer}>

            {/* Pulse rings */}
            <Animated.View
              style={[
                styles.pulseRing,
                getPulseStyle(pulse1),
              ]}
            />

            <Animated.View
              style={[
                styles.pulseRing,
                getPulseStyle(pulse2),
              ]}
            />

            {/* Outer ring */}
            <View style={styles.outerRing} />

            {/* AI Orb */}
            <Animated.View
              style={[
                styles.aiOrb,
                {
                  transform: [{ scale: orbScale }],
                  opacity: glowOpacity.interpolate({
                    inputRange: [0.4, 1],
                    outputRange: [0.85, 1],
                  }),
                },
              ]}
            >
              <View style={styles.innerOrb}>
                <Text style={styles.orbText}>J</Text>
                <Text style={styles.orbSubText}>AI CORE</Text>
              </View>
            </Animated.View>

            {/* Microphone button */}
            <Animated.View
              style={[
                styles.micFloatingButton,
                {
                  transform: [{ scale: micScale }],
                },
              ]}
            >
              <Pressable
                onPress={handleMicPress}
                onPressIn={handleMicPressIn}
                onPressOut={handleMicPressOut}
                style={[
                  styles.micButton,
                  isListening && styles.micActive,
                  !voiceAssistant && styles.micDisabled,
                ]}
              >
                <Text style={styles.micIcon}>
                  {isListening ? '■' : '🎙'}
                </Text>
              </Pressable>
            </Animated.View>

          </View>

          <Text style={styles.micTitle}>
            {!voiceAssistant
              ? 'Voice Assistant Disabled'
              : isListening
                ? 'JARVIS is Listening'
                : isProcessing
                  ? 'Processing Your Request'
                  : 'Tap to Activate JARVIS'}
          </Text>

          <Text style={styles.micSubtitle}>
            {!voiceAssistant
              ? 'Enable voice assistant in settings'
              : isListening
                ? 'Speak naturally, I am listening'
                : 'Your commands. My intelligence.'}
          </Text>

          {/* SOUND WAVE */}
          <View style={styles.waveContainer}>
            {waveValues.map((value, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.waveBar,
                  {
                    height: value.interpolate({
                      inputRange: [0.2, 1],
                      outputRange: [7, 32],
                    }),
                    opacity: isListening ? 1 : 0.55,
                  },
                ]}
              />
            ))}
          </View>

        </View>

        {/* RESPONSE CARD */}
        <View style={styles.responseCard}>
          <View style={styles.responseHeader}>
            <View style={styles.responseIcon}>
              <Text style={styles.responseIconText}>✦</Text>
            </View>

            <View style={styles.responseHeading}>
              <Text style={styles.responseLabel}>
                JARVIS RESPONSE
              </Text>

              <Text style={styles.responseSubLabel}>
                AI SYSTEM MESSAGE
              </Text>
            </View>

            <View style={styles.responseLive}>
              <View style={styles.onlineDot} />
              <Text style={styles.responseLiveText}>LIVE</Text>
            </View>
          </View>

          <Text style={styles.responseText}>
            {response}
          </Text>
        </View>

        {/* COMMAND INPUT */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>
            COMMAND CENTER
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>⌕</Text>

            <TextInput
              style={styles.input}
              placeholder="Ask JARVIS anything..."
              placeholderTextColor="#71869C"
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
        </View>

        {/* SUGGESTED COMMANDS */}
        <View style={styles.suggestionHeader}>
          <Text style={styles.sectionTitle}>
            QUICK COMMANDS
          </Text>

          <Text style={styles.suggestionHint}>
            TAP TO SELECT
          </Text>
        </View>

        <View style={styles.commandGrid}>
          {suggestions.map((item, index) => (
            <Pressable
              key={item.title}
              style={styles.commandCard}
              onPress={() => setCommand(item.title)}
            >
              <View style={styles.commandIconBox}>
                <Text style={styles.commandIcon}>
                  {item.icon}
                </Text>
              </View>

              <View style={styles.commandInfo}>
                <Text style={styles.commandText}>
                  {item.title}
                </Text>

                <Text style={styles.commandSubtitle}>
                  {item.subtitle}
                </Text>
              </View>

              <Text style={styles.commandArrow}>›</Text>
            </Pressable>
          ))}
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.footerLine} />

          <Text style={styles.footerText}>
            POWERED BY INNOVATION
          </Text>

          <Text style={styles.footerVersion}>
            JARVIS PERSONAL ASSISTANT • 2027
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 35,
  },

  backgroundCircleOne: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#102D50',
    opacity: 0.13,
    top: 170,
    right: -150,
  },

  backgroundCircleTwo: {
    position: 'absolute',
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: '#163E60',
    opacity: 0.1,
    bottom: 100,
    left: -150,
  },

  // HEADER
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  logoIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#123A57',
    borderWidth: 1,
    borderColor: COLORS.cyan,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoIconText: {
    color: COLORS.cyan,
    fontSize: 22,
    fontWeight: '900',
  },

  logo: {
    color: COLORS.cyan,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 3,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 7,
  },

  headerStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#102338',
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#1C3B52',
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: COLORS.green,
  },

  onlineText: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  // WELCOME
  welcome: {
    marginTop: 32,
  },

  greeting: {
    color: COLORS.white,
    fontSize: 27,
    fontWeight: 'bold',
  },

  question: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 8,
  },

  // STATUS
  statusCard: {
    marginTop: 25,
    backgroundColor: '#0D1D2D',
    borderWidth: 1,
    borderColor: '#1A3851',
    borderRadius: 12,
    padding: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: COLORS.cyan,
  },

  activeStatusDot: {
    backgroundColor: COLORS.green,
  },

  statusText: {
    color: '#C2D5E4',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  statusVersion: {
    color: COLORS.muted,
    fontSize: 10,
  },

  // AI CORE
  aiSection: {
    alignItems: 'center',
    marginTop: 30,
  },

  orbContainer: {
    width: 250,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },

  pulseRing: {
    position: 'absolute',
    width: 145,
    height: 145,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: COLORS.cyan,
  },

  outerRing: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#23618B',
    opacity: 0.7,
  },

  aiOrb: {
    width: 140,
    height: 140,
    borderRadius: 75,
    backgroundColor: '#102C4A',
    borderWidth: 2,
    borderColor: COLORS.cyan,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.cyan,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 25,
    elevation: 15,
  },

  innerOrb: {
    width: 116,
    height: 116,
    borderRadius: 60,
    backgroundColor: '#071827',
    borderWidth: 1,
    borderColor: '#2578A6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  orbText: {
    color: COLORS.cyan,
    fontSize: 55,
    fontWeight: '900',
    textShadowColor: COLORS.cyan,
    textShadowRadius: 15,
  },

  orbSubText: {
    color: '#85CDEB',
    fontSize: 8,
    letterSpacing: 3,
    marginTop: -5,
  },

  micFloatingButton: {
    position: 'absolute',
    bottom: 0,
    right: 25,
  },

  micButton: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: '#123A57',
    borderWidth: 2,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 12,
  },

  micActive: {
    backgroundColor: '#124B40',
    borderColor: COLORS.green,
  },

  micDisabled: {
    opacity: 0.4,
  },

  micIcon: {
    fontSize: 25,
    color: COLORS.white,
  },

  micTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 22,
  },

  micSubtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 7,
  },

  waveContainer: {
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 15,
  },

  waveBar: {
    width: 4,
    borderRadius: 5,
    backgroundColor: COLORS.cyan,
  },

  // RESPONSE
  responseCard: {
    marginTop: 25,
    padding: 17,
    backgroundColor: '#0C1D30',
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#1D4763',
  },

  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  responseIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: '#143A54',
    justifyContent: 'center',
    alignItems: 'center',
  },

  responseIconText: {
    color: COLORS.cyan,
    fontSize: 22,
  },

  responseHeading: {
    marginLeft: 11,
    flex: 1,
  },

  responseLabel: {
    color: COLORS.cyan,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },

  responseSubLabel: {
    color: COLORS.muted,
    fontSize: 8,
    marginTop: 4,
    letterSpacing: 1,
  },

  responseLive: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  responseLiveText: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: 'bold',
  },

  responseText: {
    color: '#DCEAF5',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 17,
  },

  // COMMAND INPUT
  inputSection: {
    marginTop: 27,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D1D30',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#23506C',
    marginTop: 13,
    paddingHorizontal: 13,
  },

  inputIcon: {
    color: COLORS.cyan,
    fontSize: 27,
    marginRight: 8,
  },

  input: {
    flex: 1,
    height: 54,
    color: COLORS.white,
    fontSize: 13,
  },

  sendButton: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: '#164B6A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  sendText: {
    color: COLORS.cyan,
    fontSize: 21,
  },

  // SUGGESTIONS
  suggestionHeader: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  suggestionHint: {
    color: COLORS.muted,
    fontSize: 8,
    letterSpacing: 1,
  },

  commandGrid: {
    marginTop: 14,
    gap: 10,
  },

  commandCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0C1B2C',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#193A52',
    padding: 13,
  },

  commandIconBox: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: '#12324B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  commandIcon: {
    color: COLORS.cyan,
    fontSize: 19,
  },

  commandInfo: {
    flex: 1,
    marginLeft: 12,
  },

  commandText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },

  commandSubtitle: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 4,
  },

  commandArrow: {
    color: COLORS.cyan,
    fontSize: 25,
  },

  // FOOTER
  footer: {
    alignItems: 'center',
    marginTop: 35,
  },

  footerLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#1B3B54',
    marginBottom: 17,
  },

  footerText: {
    color: COLORS.cyan,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: 'bold',
  },

  footerVersion: {
    color: '#526C82',
    fontSize: 8,
    marginTop: 8,
    letterSpacing: 1,
  },
});
