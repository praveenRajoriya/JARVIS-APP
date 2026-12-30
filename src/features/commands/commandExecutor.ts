
import {
  Linking,
  Platform,
  PermissionsAndroid,
} from 'react-native';

import {
  startActivityAsync,
} from 'expo-intent-launcher';

import { CommandResult } from './commandProcessor';

import {
  searchContact,
} from '../contacts/contactService';

// APPLICATION URLS
const appUrls: Record<string, string> = {
  youtube: 'https://www.youtube.com',
  google: 'https://www.google.com',
  chrome: 'https://www.google.com',
  whatsapp: 'https://wa.me/',
  instagram: 'https://www.instagram.com',
  facebook: 'https://www.facebook.com',
  maps: 'https://www.google.com/maps',
  spotify: 'https://open.spotify.com',
};

// NORMALIZE PHONE NUMBER FOR WHATSAPP
const normalizeWhatsAppNumber = (
  phoneNumber: string
): string => {

  let number = phoneNumber.replace(/\D/g, '');

  // Remove leading zero from local numbers
  if (number.startsWith('0')) {
    number = number.substring(1);
  }

  // Assume Indian country code for 10-digit numbers
  if (number.length === 10) {
    number = '91' + number;
  }

  return number;
};

// OPEN APPLICATION
const openApp = async (app: string): Promise<string> => {
  try {
    const url = appUrls[app];

    if (!url) {
      return `I cannot open ${app} yet.`;
    }

    if (app === 'whatsapp') {
      try {
        await Linking.openURL('whatsapp://');
        return 'Opening WhatsApp for you!';
      } catch {
        await Linking.openURL('https://wa.me/');
        return 'Opening WhatsApp link for you!';
      }
    }

    await Linking.openURL(url);

    return `Opening ${app} for you!`;

  } catch (error) {
    console.error(`${app} launch error:`, error);

    return `Unable to open ${app}. Please check whether it is installed.`;
  }
};

// GOOGLE SEARCH FUNCTION
const googleSearch = async (
  query: string
): Promise<string> => {

  if (!query.trim()) {
    return 'Please tell me what you want to search on Google.';
  }

  try {
    const searchUrl =
      `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    await Linking.openURL(searchUrl);

    return `Searching Google for ${query}.`;

  } catch (error) {
    console.error('Google search error:', error);

    return 'Unable to open Google Search.';
  }
};

// YOUTUBE SEARCH FUNCTION
const youtubeSearch = async (
  query: string
): Promise<string> => {

  try {
    const apiUrl =
      `https://pipedapi.kavin.rocks/search?q=${encodeURIComponent(query)}&filter=videos`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error('YouTube search API failed');
    }

    const data = await response.json();

    const firstVideo = data.items?.find(
      (item: any) =>
        item.type === 'stream' &&
        typeof item.url === 'string'
    );

    if (!firstVideo) {
      await Linking.openURL(
        `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
      );

      return `No video found for ${query}. Showing search results.`;
    }

    const videoIdMatch = firstVideo.url.match(
      /(?:v=|\/)([a-zA-Z0-9_-]{11})(?:&|$)/
    );

    const videoId = videoIdMatch?.[1];

    if (!videoId) {
      throw new Error('Could not extract video ID');
    }

    try {
      await Linking.openURL(`vnd.youtube://${videoId}`);
    } catch {
      await Linking.openURL(
        `https://www.youtube.com/watch?v=${videoId}&autoplay=1`
      );
    }

    return `Playing ${firstVideo.title || query} on YouTube.`;

  } catch (error) {
    console.error('YouTube autoplay error:', error);

    try {
      await Linking.openURL(
        `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
      );

      return 'Could not automatically find the first video. Showing YouTube search results.';

    } catch {
      return 'Unable to open YouTube.';
    }
  }
};

// DIRECT CALL FUNCTION
const makeDirectCall = async (
  phoneNumber: string
): Promise<string> => {

  if (Platform.OS !== 'android') {
    return 'Direct calling is supported on Android only.';
  }

  try {
    const permission = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CALL_PHONE
    );

    if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
      return 'Phone permission denied. Please allow calling permission.';
    }

    await startActivityAsync(
      'android.intent.action.CALL',
      {
        data: `tel:${phoneNumber}`,
      }
    );

    return `Calling ${phoneNumber} now.`;

  } catch (error) {
    console.error('Direct call error:', error);

    return 'Unable to place the call.';
  }
};

// WHATSAPP MESSAGE FUNCTION
const sendWhatsAppMessage = async (
  contactName: string,
  message: string
): Promise<string> => {

  try {

    if (!contactName.trim()) {
      return 'Please tell me the WhatsApp contact name.';
    }

    if (!message.trim()) {
      return 'Please tell me what message you want to send.';
    }

    // SEARCH CONTACT
    const contacts = await searchContact(contactName);

    if (contacts.length === 0) {
      return `I could not find ${contactName} in your contacts.`;
    }

    if (contacts.length > 1) {
      return (
        'Multiple contacts found: ' +
        contacts.map(contact => contact.name).join(', ') +
        '. Please say the full name.'
      );
    }

    const contact = contacts[0];

    // FORMAT PHONE NUMBER
    const phoneNumber = normalizeWhatsAppNumber(
      contact.phoneNumber
    );

    if (phoneNumber.length < 8 || phoneNumber.length > 15) {
      return `The phone number for ${contact.name} is invalid.`;
    }

    // CREATE WHATSAPP CHAT URL
    const whatsappUrl =
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // OPEN WHATSAPP CHAT WITH PREFILLED MESSAGE
    await Linking.openURL(whatsappUrl);

    return (
      `Opening WhatsApp chat with ${contact.name}. ` +
      'Your message is ready. Please review and press Send.'
    );

  } catch (error) {

    console.error('WhatsApp message error:', error);

    return (
      'Unable to open WhatsApp chat. ' +
      'Please check whether WhatsApp is installed.'
    );
  }
};

// MAIN COMMAND EXECUTOR
export const executeCommand = async (
  result: CommandResult
): Promise<string> => {

  try {

    switch (result.type) {

      // GREETING
      case 'GREETING':
        return result.message;

      // OPEN YOUTUBE
      case 'OPEN_YOUTUBE':
        return await openApp('youtube');

      // OPEN APPLICATION
      case 'OPEN_APP': {

        if (!result.app) {
          return 'App name is missing.';
        }

        return await openApp(result.app);
      }

      // GOOGLE SEARCH
      case 'GOOGLE_SEARCH': {

        if (!result.query) {
          return 'Please tell me what you want to search.';
        }

        return await googleSearch(result.query);
      }

      // YOUTUBE SEARCH
      case 'YOUTUBE_SEARCH': {

        if (!result.query) {
          return 'Please tell me what you want to play.';
        }

        return await youtubeSearch(result.query);
      }

      // TELL TIME
      case 'TELL_TIME':
        return `The current time is ${new Date().toLocaleTimeString()}`;

      // OPEN CAMERA
      case 'OPEN_CAMERA': {

        if (Platform.OS === 'android') {

          await startActivityAsync(
            'android.media.action.STILL_IMAGE_CAMERA'
          );

          return 'Opening Camera for you!';
        }

        return 'Camera command is currently supported on Android.';
      }

      // FIND CONTACT
      case 'FIND_CONTACT': {

        if (!result.contactName) {
          return 'Please tell me the contact name.';
        }

        const contacts = await searchContact(result.contactName);

        if (contacts.length === 0) {
          return `I could not find ${result.contactName} in your contacts.`;
        }

        if (contacts.length === 1) {
          return `I found ${contacts[0].name}. Phone number is ${contacts[0].phoneNumber}.`;
        }

        return (
          `I found ${contacts.length} matching contacts: ` +
          contacts.map(contact => contact.name).join(', ')
        );
      }

      // CALL CONTACT
      case 'CALL_CONTACT': {

        if (!result.contactName) {
          return 'Please tell me whom you want to call.';
        }

        const contacts = await searchContact(result.contactName);

        if (contacts.length === 0) {
          return `I could not find ${result.contactName} in your contacts.`;
        }

        if (contacts.length > 1) {
          return (
            'Multiple contacts found: ' +
            contacts.map(contact => contact.name).join(', ') +
            '. Please say the full name.'
          );
        }

        const contact = contacts[0];

        return await makeDirectCall(contact.phoneNumber);
      }

      // CALL PHONE NUMBER
      case 'CALL_NUMBER': {

        if (!result.phoneNumber) {
          return 'Please provide a phone number.';
        }

        return await makeDirectCall(result.phoneNumber);
      }

      // WHATSAPP MESSAGE
      case 'WHATSAPP_MESSAGE': {

        if (!result.contactName || !result.whatsappMessage) {
          return 'Please provide both contact name and message.';
        }

        return await sendWhatsAppMessage(
          result.contactName,
          result.whatsappMessage
        );
      }

      // HELP
      case 'HELP':
        return (
          'Here are your commands:\n' +
          '1. Open Camera\n' +
          '2. Open YouTube\n' +
          '3. Search Google\n' +
          '4. Search YouTube\n' +
          '5. Open Chrome\n' +
          '6. Open WhatsApp\n' +
          '7. Open Instagram\n' +
          '8. Open Facebook\n' +
          '9. Open Maps\n' +
          '10. Open Spotify\n' +
          '11. Tell Time\n' +
          '12. Find Contact\n' +
          '13. Call Contact\n' +
          '14. Call Phone Number\n' +
          '15. Send WhatsApp Message'
        );

      // UNKNOWN COMMAND
      case 'UNKNOWN':
      default:
        return result.message ||
          'Sorry, I did not understand your command.';
    }

  } catch (error) {

    console.error('Command execution error:', error);

    return 'Sorry, something went wrong while executing your command.';
  }
};
