import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, expect, test } from 'vitest';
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
