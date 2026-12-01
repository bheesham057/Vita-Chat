# Vita-Chat

Vita-Chat is a lightweight, responsive chat interface demo created and maintained by **Bheesham Shastri (@bheesham057)**. It presents a polished conversation experience with sample contacts and in-memory demo messaging.

> **Project status:** this repository currently contains a React frontend only. It does not include a backend, authentication, API, database, or real-time messaging service. The included conversations are sample content, and messages sent in the UI disappear when the page is reloaded.

## Overview

Vita-Chat is a starting point for a chat product: it provides an interactive conversation UI and clear product branding, while leaving server-side messaging and account features for a future implementation.

## Features

- Responsive conversation list and chat layout.
- Search sample conversations by contact name or preview.
- Send temporary messages in the currently selected conversation.
- Chat with VitaBot, a free, rule-based automated assistant with greetings, help, feature answers, basic context, and a transparent fallback.
- Pause or resume VitaBot replies, clear its history, or start a fresh conversation.
- Unread indicators that clear when a conversation is selected.
- Activity, settings, and About views with empty/demo states.
- A highlighted creator profile with GitHub and Facebook links supplied by the project owner.
- Keyboard-accessible controls, visible focus states, and reduced-motion support.

Calls, account management, notifications, and persistence are not connected in this frontend demo.

## Using VitaBot

Choose **VitaBot** in the conversation list and send a message. The assistant shows a short typing indicator before replying. Its local rules cover greetings, common questions, thanks, help, Vita-Chat demo features, and a few follow-up messages; unmatched questions receive an explicit rule-based fallback.

Use **Auto-reply on/off** to enable or pause responses. Messages can still be entered while replies are paused. **Clear conversation** removes the current VitaBot transcript; **New conversation** starts again with its welcome message. Chat and bot history are held in memory only and are reset when the page reloads.

VitaBot runs entirely in the browser and needs no API key or paid service. Its provider contract lives in `src/bot/ruleBasedProvider.js`; a future AI provider can implement the same `reply({ message, messageId, history })` interface. Any provider that needs credentials or calls a model should be connected through a trusted backend, not by embedding secrets in this frontend.

## Screenshots

Screenshots are not included yet. Add screenshots here when they are available.

## Technology

- React 19
- Vite 8
- JavaScript and CSS
- Font Awesome React icons
- Vitest and jsdom

There is no backend framework, database, or environment-specific API configured in this repository.

## Prerequisites

- Node.js 20.19 or newer, or 22.12 or newer
- npm (included with Node.js)
- Git

## Installation

Clone the repository and install its locked dependencies:

```bash
git clone https://github.com/bheesham057/Vita-Chat.git
cd Vita-Chat
npm ci
```

Start the development server:

```bash
npm start
```

Open the local URL printed by Vite (by default [http://localhost:5173](http://localhost:5173)).

## Environment configuration

No environment variables are required by the current application. There are no API endpoints or secrets to configure. Do not put credentials or private keys in frontend code or in variables prefixed with `REACT_APP_`; values compiled into a browser app are public.

## Database setup

No database is included or required. Sample contacts and messages are defined in the frontend and held in React state while the page is open. No records are written to local storage or a remote service.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm start` | Start the Vite development server. |
| `npm test` | Run the Vitest suite once. |
| `npm run test:watch` | Run Vitest in watch mode. |
| `npm run build` | Create an optimized static production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |

## Project structure

```text
public/
  manifest.json             Vita-Chat install/display metadata
  vita-chat-icon.svg        Vita-Chat app icon
index.html                  HTML document, metadata, and application title
vite.config.mjs              Vite, React, and Vitest configuration
src/
  App.jsx                   Demo conversation state and application views
  App.css                   Layout, components, responsive styles, and theme
  index.css                 Global styles and resets
  index.jsx                 React application entry point
  Components/
    Chatroom.jsx            Conversation history and message composer
    Navbar.jsx              Main navigation and profile
    Search.jsx              Conversation search input
    Users.jsx               Filtered conversation list
  App.test.jsx              Focused UI interaction tests
  bot/
    ruleBasedProvider.js    VitaBot rules and provider interface
    ruleBasedProvider.test.js Rule and provider tests
package.json                Dependencies and npm scripts
```

## Testing and production build

Run the tests and production build before publishing:

```bash
npm test
npm run build
```

The production output is static content in `dist/` and can be deployed to any static hosting service that serves the application entry point. No server API is bundled.

## Troubleshooting

- **Dependencies appear inconsistent:** run `npm ci` to reinstall exactly what is recorded in `package-lock.json`.
- **The development server port is occupied:** stop the other process or use Vite's `--port` option.
- **A message disappears after refresh:** this is expected; demo messages are in memory and are not persisted.
- **A user/account or server response is unavailable:** authentication and backend services are not part of this repository.
- **Node.js version is rejected:** use Node.js 20.19+ or 22.12+ as required by the current Vite toolchain.

## Security considerations

This is a frontend demo, not a secure messaging service. It has no authentication, authorization, transport to a backend, database, or server-side validation. Do not enter real private or sensitive messages. Any future backend should add secure authentication, authorization checks, input validation, abuse protections, transport security, and secret management; browser-delivered configuration must be treated as public.

The project uses Vite rather than the unmaintained Create React App toolchain. Check dependencies regularly with `npm audit`; `npm audit --omit=dev` checks the smaller set of packages needed at runtime.

## Developer

**Bheesham Shastri** — **@bheesham057**

Original creator of this customized Vita-Chat version, and its developer and maintainer. This attribution does not claim authorship of every line inherited from the project it started from.

- GitHub: [github.com/bheesham057](https://github.com/bheesham057)
- Facebook: [facebook.com/bheesham057](https://www.facebook.com/bheesham057)
- Project: [bheesham057/Vita-Chat](https://github.com/bheesham057/Vita-Chat)

## License

No `LICENSE` file or license declaration is present in this repository. No open-source reuse terms are specified; contact the project owner before redistributing or reusing the code.
