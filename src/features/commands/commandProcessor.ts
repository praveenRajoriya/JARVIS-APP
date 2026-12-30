
export type AppName =
  | 'youtube'
  | 'google'
  | 'chrome'
  | 'whatsapp'
  | 'instagram'
  | 'facebook'
  | 'maps'
  | 'spotify';

export type CommandType =
  | 'GREETING'
  | 'OPEN_YOUTUBE'
  | 'OPEN_APP'
  | 'TELL_TIME'
  | 'OPEN_CAMERA'
  | 'CALL_CONTACT'
  | 'CALL_NUMBER'
  | 'FIND_CONTACT'
  | 'WHATSAPP_MESSAGE'
  | 'YOUTUBE_SEARCH'
  | 'GOOGLE_SEARCH'
  | 'HELP'
  | 'UNKNOWN';

export interface CommandResult {
  type: CommandType;
  message: string;
  app?: AppName;
  contactName?: string;
  phoneNumber?: string;
  query?: string;
  whatsappMessage?: string;
}

export function processCommand(
  userCommand: string
): CommandResult {

  const command = userCommand.toLowerCase().trim();

  if (!command) {
    return {
      type: 'UNKNOWN',
      message: 'Please enter a command.',
    };
  }

  // GREETING
  if (
    command.includes('hello') ||
    command.includes('hi jarvis') ||
    command.includes('hey jarvis')
  ) {
    return {
      type: 'GREETING',
      message: 'Hello! How can I help you?',
    };
  }

  // WHATSAPP MESSAGE
  const whatsappPatterns = [
    /^(?:jarvis\s+)?send\s+(.+?)\s+(?:a\s+)?whatsapp\s+message\s+saying\s+(.+)$/,
    /^(?:jarvis\s+)?send\s+(?:a\s+)?whatsapp\s+message\s+to\s+(.+?)\s+saying\s+(.+)$/,
    /^(?:jarvis\s+)?send\s+whatsapp\s+to\s+(.+?)\s+saying\s+(.+)$/,
    /^(?:jarvis\s+)?whatsapp\s+(.+?)\s+saying\s+(.+)$/,
    /^(?:jarvis\s+)?send\s+a\s+message\s+to\s+(.+?)\s+on\s+whatsapp\s+saying\s+(.+)$/,
  ];

  for (const pattern of whatsappPatterns) {
    const match = command.match(pattern);

    if (match) {
      const contactName = match[1].trim();
      const whatsappMessage = match[2].trim();

      return {
        type: 'WHATSAPP_MESSAGE',
        contactName,
        whatsappMessage,
        message: `Preparing WhatsApp message for ${contactName}.`,
      };
    }
  }

  // GOOGLE SEARCH
  const googlePatterns = [
    /^(?:jarvis\s+)?search\s+(?:on\s+)?google\s+(.+)$/,
    /^(?:jarvis\s+)?google\s+(.+)$/,
    /^(?:jarvis\s+)?search\s+(.+?)\s+on\s+google$/,
    /^(?:jarvis\s+)?search\s+(.+)$/,
    /^(?:jarvis\s+)?find\s+(.+)$/,
  ];

  for (const pattern of googlePatterns) {
    const match = command.match(pattern);

    if (match) {
      const query = match[1].trim();

      if (query && query !== 'google') {
        return {
          type: 'GOOGLE_SEARCH',
          query,
          message: `Searching Google for ${query}.`,
        };
      }
    }
  }

  // YOUTUBE SEARCH
  const youtubeSearchMatch = command.match(
    /^(?:jarvis\s+)?(?:search|find)\s+(.+?)\s+on\s+youtube$/
  );

  if (youtubeSearchMatch) {
    return {
      type: 'YOUTUBE_SEARCH',
      query: youtubeSearchMatch[1].trim(),
      message: `Searching YouTube for ${youtubeSearchMatch[1]}.`,
    };
  }

  // PLAY SONG ON YOUTUBE
  const playMatch = command.match(
    /^(?:jarvis\s+)?play\s+(.+)$/
  );

  if (playMatch) {
    return {
      type: 'YOUTUBE_SEARCH',
      query: playMatch[1].trim(),
      message: `Searching YouTube for ${playMatch[1]}.`,
    };
  }

  // OPEN CAMERA
  if (
    command.includes('open camera') ||
    command.includes('launch camera')
  ) {
    return {
      type: 'OPEN_CAMERA',
      message: 'Opening camera for you.',
    };
  }

  // TELL TIME
  if (
    command.includes('what time') ||
    command.includes('current time')
  ) {
    return {
      type: 'TELL_TIME',
      message: `The current time is ${new Date().toLocaleTimeString()}.`,
    };
  }

  // CALL PHONE NUMBER
  const numberMatch = command.match(
    /^(?:jarvis\s+)?(?:call|dial)\s+([+0-9][0-9\s-]{5,})$/
  );

  if (numberMatch) {
    const phoneNumber = numberMatch[1].replace(/[\s-]/g, '');

    return {
      type: 'CALL_NUMBER',
      phoneNumber,
      message: `Opening dialer for ${phoneNumber}.`,
    };
  }

  // FIND CONTACT
  const findMatch = command.match(
    /^(?:jarvis\s+)?(?:find|search for|look up)\s+(.+?)(?:\s+in my contacts)?$/
  );

  if (findMatch) {
    return {
      type: 'FIND_CONTACT',
      contactName: findMatch[1].trim(),
      message: `Searching for ${findMatch[1]}.`,
    };
  }

  // CALL CONTACT
  const callMatch = command.match(
    /^(?:jarvis\s+)?(?:call|dial)\s+(.+)$/
  );

  if (callMatch) {
    return {
      type: 'CALL_CONTACT',
      contactName: callMatch[1].trim(),
      message: `Searching for ${callMatch[1]}.`,
    };
  }

  // OPEN APPLICATIONS
  const apps: { name: AppName; keywords: string[] }[] = [
    { name: 'youtube', keywords: ['youtube'] },
    { name: 'chrome', keywords: ['chrome', 'google chrome'] },
    { name: 'maps', keywords: ['google maps', 'maps'] },
    { name: 'google', keywords: ['google'] },
    { name: 'whatsapp', keywords: ['whatsapp'] },
    { name: 'instagram', keywords: ['instagram'] },
    { name: 'facebook', keywords: ['facebook'] },
    { name: 'spotify', keywords: ['spotify'] },
  ];

  const wantsToOpenApp = ['open', 'launch', 'start'].some(
    word => command.includes(word)
  );

  if (wantsToOpenApp) {
    const matchedApp = apps.find(app =>
      app.keywords.some(keyword =>
        command.includes(keyword)
      )
    );

    if (matchedApp) {
      return {
        type: 'OPEN_APP',
        app: matchedApp.name,
        message: `Opening ${matchedApp.name} for you.`,
      };
    }
  }

  // HELP
  if (
    command === 'help' ||
    command.includes('what can you do')
  ) {
    return {
      type: 'HELP',
      message:
        'I can open applications, search Google and YouTube, send WhatsApp messages, call contacts, find contacts, open camera and tell time.',
    };
  }

  // UNKNOWN COMMAND
  return {
    type: 'UNKNOWN',
    message: "Sorry, I don't understand that command yet.",
  };
}
