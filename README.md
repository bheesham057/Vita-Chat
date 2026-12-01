<div align="center">

# Vita-Chat

**A lightweight, responsive chat interface demo with a built-in rule-based assistant, VitaBot.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://vitachat057.netlify.app/)
[![Source Code](https://img.shields.io/badge/Source-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bheesham057/Vita-Chat)

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-20.19%2B_%7C_22.12%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Status](https://img.shields.io/badge/Status-Frontend_demo-orange?style=flat-square)
![License](https://img.shields.io/badge/License-Not_specified-lightgrey?style=flat-square)

[Overview](#project-overview) |
[Features](#key-features) |
[VitaBot](#vitabot-chat-assistant) |
[Install](#installation-guide) |
[Scripts](#available-scripts) |
[Developer](#developer)

</div>

---

> [!NOTE]
> **Project status:** this repository contains a **React frontend only**. It has no backend, authentication, API, database, or real-time messaging service. The conversations are sample content, and messages you send disappear when the page is reloaded.

## Table of Contents

- [Project Overview](#project-overview)
- [About Vita-Chat](#about-vita-chat)
- [Key Features](#key-features)
- [VitaBot Chat Assistant](#vitabot-chat-assistant)
- [Screenshots](#screenshots)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Folder Structure](#folder-structure)
- [System Requirements](#system-requirements)
- [Installation Guide](#installation-guide)
- [Environment Configuration](#environment-configuration)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Available Scripts](#available-scripts)
- [How to Use Vita-Chat](#how-to-use-vita-chat)
- [VitaBot Usage](#vitabot-usage)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Security Considerations](#security-considerations)
- [Future Improvements](#future-improvements)
- [Developer](#developer)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview

Vita-Chat is a polished chat interface demo. It provides a conversation list, a message view, search, and an automated assistant, all running in the browser with sample contacts and in-memory messaging.

It is a **starting point for a chat product**: the interface and branding are in place, while server-side messaging and account features are left for a future implementation.

## About Vita-Chat

| | |
| --- | --- |
| **Type** | Frontend chat UI demo |
| **Built with** | React 19, Vite 8, JavaScript, CSS |
| **Data** | Sample contacts and messages held in React state (not persisted) |
| **Assistant** | VitaBot, a free, rule-based assistant that runs in the browser |
| **Backend** | None |
| **Live demo** | [vitachat057.netlify.app](https://vitachat057.netlify.app/) |

## Key Features

| Feature | Details |
| --- | --- |
| 📱 **Responsive layout** | Conversation list and chat view that adapt to screen size |
| 🔍 **Search** | Filter sample conversations by contact name or message preview |
| 💬 **Messaging** | Send temporary messages in the selected conversation |
| 🤖 **VitaBot** | Rule-based assistant with greetings, help, feature answers, basic context, and a clear fallback |
| ⏯️ **Bot controls** | Pause or resume replies, clear its history, or start a fresh conversation |
| 🔵 **Unread indicators** | Clear automatically when you open a conversation |
| 🗂️ **Extra views** | Activity, Settings, and About views with empty/demo states |
| 👤 **Creator profile** | Highlighted profile with GitHub and Facebook links |
| ♿ **Accessibility** | Keyboard-accessible controls, visible focus states, and reduced-motion support |

> Calls, account management, notifications, and persistence are **not** connected in this demo.

## VitaBot Chat Assistant

VitaBot is Vita-Chat's built-in automated assistant.

| Aspect | Details |
| --- | --- |
| **How it works** | Rule-based matching that runs entirely in the browser |
| **Cost / keys** | Free. No API key, account, or paid service required |
| **Handles** | Greetings, common questions, thanks, help, Vita-Chat demo features, and a few follow-up messages |
| **Typing indicator** | A short typing indicator appears before each reply |
| **Unmatched input** | Receives an explicit rule-based fallback message |
| **Memory** | Chat and bot history are kept in memory only and reset on page reload |

**Limitations:** VitaBot is not an AI model. It only answers what its local rules cover and does not connect to any external service.

**Extensibility:** the bot's provider contract lives in `src/bot/ruleBasedProvider.js`. A future AI provider can implement the same interface:

```js
reply({ message, messageId, history })
```

> [!WARNING]
> Any provider that needs credentials or calls a model should be connected through a **trusted backend**. Never embed secrets in this frontend.

## Screenshots

> Screenshots are not included yet. Add yours using the steps below.

1. Create a folder such as `docs/screenshots/` and add your images.
2. Replace the placeholders below with the image links.

<table>
  <tr>
    <td align="center"><b>Chat View</b><br /><!-- <img src="docs/screenshots/chat.png" alt="Vita-Chat chat view" width="100%" /> --><i>Screenshot coming soon</i></td>
    <td align="center"><b>VitaBot Conversation</b><br /><!-- <img src="docs/screenshots/vitabot.png" alt="VitaBot conversation" width="100%" /> --><i>Screenshot coming soon</i></td>
  </tr>
  <tr>
    <td align="center"><b>Mobile View</b><br /><!-- <img src="docs/screenshots/mobile.png" alt="Vita-Chat on mobile" width="100%" /> --><i>Screenshot coming soon</i></td>
    <td align="center"><b>Activity / Settings</b><br /><!-- <img src="docs/screenshots/settings.png" alt="Vita-Chat settings view" width="100%" /> --><i>Screenshot coming soon</i></td>
  </tr>
</table>

## Technology Stack

| Technology | Role |
| --- | --- |
| [React 19](https://react.dev/) | User interface |
| [Vite 8](https://vite.dev/) | Development server and production build |
| JavaScript and CSS | Application logic and styling |
| [Font Awesome](https://fontawesome.com/) (React, free solid and brands icons) | Icons |
| [Vitest](https://vitest.dev/) and [jsdom](https://github.com/jsdom/jsdom) | Testing |
| [Netlify](https://www.netlify.com/) | Live demo hosting |

There is no backend framework, database, or environment-specific API configured in this repository.

## Project Architecture

Vita-Chat is a single-page, client-side application. All state lives in React and all VitaBot logic runs in the browser.

```mermaid
flowchart LR
    U([User]) --> UI

    subgraph Browser
        UI["React UI<br/>(App.jsx, Components/)"]
        S[("In-memory state<br/>sample chats and messages")]
        B["VitaBot rules<br/>(bot/ruleBasedProvider.js)"]
        UI <--> S
        UI -- "reply({ message, messageId, history })" --> B
        B -- "bot reply" --> UI
    end

    X["Backend / API / Database<br/>(not included)"]:::none
    UI -. "not connected" .-> X

    classDef none stroke-dasharray: 4 4,fill:none;
```

| Layer | Responsibility |
| --- | --- |
| `App.jsx` | Demo conversation state and application views |
| `Components/` | Navbar and profile, search input, conversation list, chat room and composer |
| `bot/` | VitaBot rules and the provider interface |

## Folder Structure

```text
Vita-Chat/
├── public/
│   ├── manifest.json              Install/display metadata
│   └── vita-chat-icon.svg         App icon
├── src/
│   ├── Components/
│   │   ├── Chatroom.jsx           Conversation history and message composer
│   │   ├── Navbar.jsx             Main navigation and profile
│   │   ├── Search.jsx             Conversation search input
│   │   └── Users.jsx              Filtered conversation list
│   ├── bot/
│   │   ├── ruleBasedProvider.js        VitaBot rules and provider interface
│   │   └── ruleBasedProvider.test.js   Rule and provider tests
│   ├── App.jsx                    Demo conversation state and application views
│   ├── App.css                    Layout, components, responsive styles, theme
│   ├── App.test.jsx               UI interaction tests
│   ├── index.css                  Global styles and resets
│   └── index.jsx                  React entry point
├── .gitignore
├── index.html                     HTML document, metadata, and title
├── package.json                   Dependencies and npm scripts
├── package-lock.json              Locked dependency versions
├── vite.config.mjs                Vite, React, and Vitest configuration
└── README.md
```

## System Requirements

| Requirement | Version |
| --- | --- |
| [Node.js](https://nodejs.org/) | 20.19 or newer, or 22.12 or newer (required by the Vite toolchain) |
| npm | Included with Node.js |
| [Git](https://git-scm.com/downloads) | Any recent version |
| Browser | A modern browser such as Chrome, Edge, Firefox, or Safari |

Check your versions:

```bash
node --version
npm --version
git --version
```

## Installation Guide

**1. Clone the repository**

```bash
git clone https://github.com/bheesham057/Vita-Chat.git
cd Vita-Chat
```

**2. Install dependencies**

`npm ci` installs exactly the versions recorded in `package-lock.json`:

```bash
npm ci
```

**3. Start the development server**

```bash
npm start
```

**4. Open the app**

Open the local URL printed by Vite, by default [http://localhost:5173](http://localhost:5173).

## Environment Configuration

**No environment variables are required.** There are no API endpoints or secrets to configure, and no `.env` file is needed.

> [!CAUTION]
> Values compiled into a browser app are public. Never put credentials or private keys in frontend code or in browser-exposed environment variables.

## Database Setup

**No database is included or required.** Sample contacts and messages are defined in the frontend and held in React state while the page is open. Nothing is written to local storage or a remote service, so there is nothing to initialize or migrate.

## Running the Application

There is no separate backend to start. Only the frontend runs.

| Goal | Command | Result |
| --- | --- | --- |
| Develop locally | `npm start` | Vite dev server (default `http://localhost:5173`) |
| Use another port | `npm start -- --port 3000` | Dev server on port 3000 |
| Preview a production build | `npm run build` then `npm run preview` | Serves the optimized build from `dist/` |

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm start` | Start the Vite development server (same as `dev`) |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run build` | Create an optimized static production build in `dist/` |
| `npm run preview` | Preview the production build locally |

Run the tests and a production build before publishing:

```bash
npm test
npm run build
```

## How to Use Vita-Chat

1. **Browse conversations.** The sample contacts appear in the conversation list.
2. **Search.** Type in the search box to filter by contact name or message preview.
3. **Open a conversation.** Select a contact. Its unread indicator clears.
4. **Send a message.** Type in the composer and send. Messages are temporary and are lost on reload.
5. **Explore other views.** Open Activity, Settings, or About to see their demo states.
6. **Meet the creator.** The highlighted profile links to the developer's GitHub and Facebook pages.

## VitaBot Usage

1. Choose **VitaBot** in the conversation list.
2. Send a message, such as a greeting or a question about Vita-Chat's features.
3. VitaBot shows a short typing indicator, then replies.

| Control | What it does |
| --- | --- |
| **Auto-reply on/off** | Enables or pauses VitaBot's replies. You can still type while replies are paused |
| **Clear conversation** | Removes the current VitaBot transcript |
| **New conversation** | Starts again with VitaBot's welcome message |

## Deployment

The production build is static content in `dist/` and can be hosted on any static hosting service. No server API is bundled. The live demo is hosted on Netlify.

To deploy your own copy on [Netlify](https://docs.netlify.com/), use these settings when importing the repository:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |

## Troubleshooting

| Problem | Solution |
| --- | --- |
| Dependencies look inconsistent | Run `npm ci` to reinstall exactly what `package-lock.json` records |
| Development server port is in use | Stop the other process, or run `npm start -- --port 3000` |
| Node.js version is rejected | Use Node.js 20.19+ or 22.12+ |
| Messages disappear after refresh | Expected behavior. Messages are in memory and are not persisted |
| No accounts, login, or server responses | Authentication and backend services are not part of this repository |
| Live demo does not load | Check the Netlify deploy status and confirm the site name is `vitachat057` |

## Security Considerations

> [!IMPORTANT]
> Vita-Chat is a **frontend demo, not a secure messaging service**. Do not enter real private or sensitive messages.

- There is no authentication, authorization, backend transport, database, or server-side validation.
- Any future backend should add secure authentication, authorization checks, input validation, abuse protections, transport security, and secret management.
- Browser-delivered configuration must be treated as public.
- The project uses Vite rather than the unmaintained Create React App toolchain.
- Check dependencies regularly with `npm audit`. Use `npm audit --omit=dev` to check only the packages needed at runtime.

## Future Improvements

These are suggestions and are **not implemented**:

- [ ] Backend API with real-time messaging
- [ ] User accounts and authentication
- [ ] Persistent storage for conversations
- [ ] AI-powered VitaBot provider through a trusted backend
- [ ] Notifications and calling features
- [ ] Screenshots and a short demo video

## Developer

<div align="center">

### Bheesham Shastri

**@bheesham057**, developer and maintainer of this customized Vita-Chat project

[![GitHub](https://img.shields.io/badge/GitHub-bheesham057-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bheesham057)
[![Facebook](https://img.shields.io/badge/Facebook-bheesham057-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/bheesham057)

</div>

Original creator of this customized Vita-Chat version, and its developer and maintainer. This attribution does not claim authorship of every line inherited from the project it started from.

## Contributing

Contributions, bug reports, and suggestions are welcome.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/your-feature-name`
3. Install dependencies with `npm ci` and make your changes.
4. Run `npm test` and `npm run build`, and confirm both succeed.
5. Commit: `git commit -m "Describe your change"`
6. Push: `git push origin feature/your-feature-name`
7. Open a pull request describing what you changed and why.

Please do not commit secrets, credentials, or private keys.

## License

No `LICENSE` file or license declaration is present in this repository. No open-source reuse terms are specified; contact the project owner before redistributing or reusing the code.

---

<div align="center">

Made by [Bheesham Shastri](https://github.com/bheesham057)

</div>