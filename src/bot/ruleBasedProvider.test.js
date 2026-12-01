import { describe, expect, test } from 'vitest';
import { createReplyProvider, getRuleBasedReply } from './ruleBasedProvider';

describe('VitaBot rule-based replies', () => {
  test.each([
    ['Hello', 'Hi! I’m VitaBot'],
    ['How are you?', 'I’m doing well'],
    ['Thanks!', 'You’re welcome'],
    ['Who are you?', 'I’m VitaBot'],
    ['What can I do in Vita-Chat?', 'search sample conversations'],
    ['help', 'Try asking who I am'],
  ])('responds to common message: %s', (message, expectedReply) => {
    expect(getRuleBasedReply({ message })).toContain(expectedReply);
  });

  test('uses earlier conversation messages for basic context', () => {
    const history = [
      { id: 'welcome', from: 'them', text: 'Hi!' },
      { id: 'message-1', from: 'you', text: 'I am exploring the inbox.' },
      { id: 'message-2', from: 'you', text: 'What did I just say?' },
    ];

    expect(getRuleBasedReply({ message: 'What did I just say?', messageId: 'message-2', history }))
      .toContain('I am exploring the inbox.');
    expect(getRuleBasedReply({
      message: 'Hey',
      messageId: 'message-3',
      history,
    })).toContain('Hey again!');
  });

  test('uses a transparent fallback and handles empty input safely', () => {
    expect(getRuleBasedReply({ message: 'Tell me the weather' })).toContain('rule-based assistant');
    expect(getRuleBasedReply({ message: '  ' })).toContain('didn’t receive a message');
  });

  test('keeps the provider interface ready for a future server-backed AI provider', async () => {
    const aiProvider = async ({ message }) => `AI response to: ${message}`;
    const provider = createReplyProvider({ mode: 'ai', aiProvider });

    await expect(provider.reply({ message: 'Hello' })).resolves.toBe('AI response to: Hello');
    expect(() => createReplyProvider({ mode: 'ai' })).toThrow('Unsupported VitaBot reply provider');
  });
});
