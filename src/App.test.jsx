import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root;
let container;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<App />));
});

afterEach(() => {
  act(() => root.unmount());
  document.body.removeChild(container);
  vi.useRealTimers();
});

function click(element) {
  act(() => element.dispatchEvent(new MouseEvent('click', { bubbles: true })));
}

function changeValue(element, value) {
  act(() => {
    const setter = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(element),
      'value',
    ).set;
    setter.call(element, value);
    element.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

function openBot() {
  const botConversation = Array.from(container.querySelectorAll('.conversation-item'))
    .find((button) => button.textContent.includes('VitaBot'));
  click(botConversation);
}

function sendMessage(text) {
  const composer = container.querySelector('#message-composer');
  changeValue(composer, text);
  click(container.querySelector('[aria-label="Send message"]'));
}

async function waitForBotReply() {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(700);
  });
}

test('shows Vita-Chat branding and a conversation', () => {
  expect(container.textContent).toContain('vita-chat');
  expect(container.textContent).toContain('Maya Chen');
  expect(container.textContent).toContain('That sounds like a lovely plan!');
});

test('filters conversations and sends a message in the demo chat', () => {
  const search = container.querySelector('[aria-label="Search conversations"]');
  changeValue(search, 'Jordan');

  const jordan = Array.from(container.querySelectorAll('.conversation-item'))
    .find((button) => button.textContent.includes('Jordan Lee'));
  expect(jordan).toBeTruthy();
  expect(container.querySelector('.conversation-list').textContent).not.toContain('Maya Chen');
  click(jordan);

  const composer = container.querySelector('#message-composer');
  changeValue(composer, 'See you soon!');
  click(container.querySelector('[aria-label="Send message"]'));

  expect(container.textContent).toContain('See you soon!');
  expect(composer.value).toBe('');
});

test('shows the developer identity and official social links', () => {
  const aboutButton = Array.from(container.querySelectorAll('.nav-item'))
    .find((button) => button.textContent.includes('About the developer'));
  click(aboutButton);

  expect(container.textContent).toContain('DEV BY BHEES​​HAM057');
  expect(container.querySelector('a[href="https://github.com/bheesham057"]')).toBeTruthy();
  expect(container.querySelector('a[href="https://www.facebook.com/bheesham057"]')).toBeTruthy();
});

test('welcomes users to VitaBot and replies once after the typing indicator', async () => {
  vi.useFakeTimers();
  openBot();

  expect(container.textContent).toContain('Automated Assistant');
  expect(container.textContent).toContain('VitaBot is online');
  expect(container.textContent).toContain('type “help” to get started');
  expect(container.querySelector('[aria-label="Send message"]').disabled).toBe(true);

  sendMessage('Hello');
  expect(container.querySelector('[aria-label="VitaBot is typing"]')).toBeTruthy();
  await waitForBotReply();

  expect(container.querySelector('[aria-label="VitaBot is typing"]')).toBeNull();
  expect(container.querySelectorAll('[data-source="bot"]')).toHaveLength(2);
  expect(container.textContent).toContain('Hi! I’m VitaBot');
  expect(container.querySelector('[data-source="user"]').textContent).toContain('Hello');
});

test('answers consecutive VitaBot messages without replying in human chats', async () => {
  vi.useFakeTimers();
  sendMessage('A message for Maya');
  await waitForBotReply();
  expect(container.querySelector('[data-source="bot"]')).toBeNull();

  openBot();
  sendMessage('Hi');
  sendMessage('Hey');
  sendMessage('Thanks');
  await waitForBotReply();

  expect(container.querySelectorAll('[data-source="bot"]')).toHaveLength(4);
  expect(container.querySelectorAll('[data-source="user"]')).toHaveLength(3);
  expect(container.textContent).toContain('Hey again!');
  expect(container.textContent).toContain('You’re welcome!');
});

test('pauses and resumes replies, clears history, and starts a fresh conversation', async () => {
  vi.useFakeTimers();
  openBot();

  click(container.querySelector('.bot-toggle'));
  expect(container.querySelector('.bot-toggle').getAttribute('aria-pressed')).toBe('false');
  sendMessage('Hello');
  expect(container.querySelector('[aria-label="VitaBot is typing"]')).toBeNull();
  await waitForBotReply();
  expect(container.querySelectorAll('[data-source="bot"]')).toHaveLength(1);
  expect(container.textContent).toContain('VitaBot is paused');

  click(container.querySelector('.bot-toggle'));
  sendMessage('Thanks');
  await waitForBotReply();
  expect(container.querySelectorAll('[data-source="bot"]')).toHaveLength(2);

  click(container.querySelector('[aria-label="Clear VitaBot conversation"]'));
  expect(container.querySelector('.bot-empty-state')).toBeTruthy();
  expect(container.querySelectorAll('.message-row')).toHaveLength(0);

  click(container.querySelector('[aria-label="Start a new VitaBot conversation"]'));
  expect(container.querySelector('.bot-empty-state')).toBeNull();
  expect(container.querySelectorAll('[data-source="bot"]')).toHaveLength(1);
  expect(container.textContent).toContain('type “help” to get started');
});
