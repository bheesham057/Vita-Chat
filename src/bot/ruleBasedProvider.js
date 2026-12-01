function normalizeMessage(message) {
  return message
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^\p{L}\p{N}\s'-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function findPreviousUserMessage(history, currentMessageId) {
  return [...history]
    .reverse()
    .find((message) => message.from === 'you' && message.id !== currentMessageId);
}

export function getRuleBasedReply({ message, messageId, history = [] }) {
  if (typeof message !== 'string' || !message.trim()) {
    return 'I didn’t receive a message. Try sending a few words, and I’ll do my best to help.';
  }

  const normalized = normalizeMessage(message);
  const previousUserMessage = findPreviousUserMessage(history, messageId);

  if (/^(hi|hello|hey|hiya|good morning|good afternoon|good evening)\b/.test(normalized)) {
    return previousUserMessage
      ? 'Hey again! What would you like to talk about?'
      : 'Hi! I’m VitaBot, Vita-Chat’s automated assistant. Ask me about this demo or type “help” to get started.';
  }

  if (/^(who are you|what are you|introduce yourself|who is vitabot|what is vitabot)\b/.test(normalized)) {
    return 'I’m VitaBot, a lightweight rule-based assistant built into Vita-Chat. I can answer a few common questions and help you explore the demo.';
  }

  if (/^(how are you|how's it going|how are things|how do you feel)\b/.test(normalized)) {
    return 'I’m doing well, thanks for asking! I’m here and ready to help with Vita-Chat.';
  }

  if (/^(what did i (just )?say|repeat my (last|previous) message|what was my last message)\b/.test(normalized)) {
    return previousUserMessage
      ? `Your previous message was: “${previousUserMessage.text}”`
      : 'This is the start of our conversation, so there isn’t an earlier message to repeat yet.';
  }

  if (/^(tell me more|go on|more details)\b/.test(normalized)) {
    return 'In this demo, search narrows the sample chats, selecting a contact opens that conversation, and messages stay in page memory only.';
  }

  if (/^(thanks|thank you|thx|thank you so much)\b/.test(normalized) || /\bthanks for\b/.test(normalized)) {
    return 'You’re welcome! If you need anything else, just ask.';
  }

  if (/^(bye|goodbye|see you|talk later)\b/.test(normalized)) {
    return 'Goodbye! I’ll be here if you need help with the Vita-Chat demo.';
  }

  if (/^(yes|yeah|yep|sure|okay|ok|got it)\b/.test(normalized)) {
    return 'Got it! What would you like help with next?';
  }

  if (/\b(vita-?chat|app features|features|what can i do)\b/.test(normalized)) {
    return 'Vita-Chat lets you search sample conversations, switch between chats, and send temporary messages. This demo doesn’t connect to a server or save messages.';
  }

  if (/\b(help|how do i|how can i)\b/.test(normalized)) {
    return 'Try asking who I am, saying hello or thanks, or asking about Vita-Chat’s features. Use the inbox search to find a chat, or choose VitaBot to talk with me.';
  }

  if (/^(i am|i'm|im) (good|fine|great|okay|well)\b/.test(normalized)) {
    return 'Glad to hear it! What would you like to chat about?';
  }

  return 'I’m a simple rule-based assistant, so I may not understand every message. Try asking for help or asking about Vita-Chat’s features.';
}

export const ruleBasedProvider = {
  mode: 'rules',
  async reply(input) {
    return getRuleBasedReply(input);
  },
};

export function createReplyProvider({ mode = 'rules', aiProvider } = {}) {
  if (mode === 'rules') return ruleBasedProvider;
  if (mode === 'ai' && typeof aiProvider === 'function') {
    return { mode: 'ai', reply: aiProvider };
  }
  throw new Error(`Unsupported VitaBot reply provider: ${mode}`);
}
