import { useEffect, useMemo, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faGithub } from '@fortawesome/free-brands-svg-icons';
import './App.css';
import Navbar from './Components/Navbar';
import Search from './Components/Search';
import Users from './Components/Users';
import Chatroom from './Components/Chatroom';
import { createReplyProvider } from './bot/ruleBasedProvider';

const VITABOT_ID = 'vitabot';
const replyProvider = createReplyProvider({ mode: 'rules' });

function formatMessageTime() {
  return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date());
}

function createBotWelcomeMessage(id) {
  return {
    id,
    from: 'them',
    source: 'bot',
    text: 'Hi! I’m VitaBot, Vita-Chat’s automated assistant. Ask me about this demo or type “help” to get started.',
    time: 'Just now',
  };
}

const initialConversations = [
  {
    id: VITABOT_ID,
    name: 'VitaBot',
    initials: 'VB',
    color: 'bot',
    status: 'Online',
    isBot: true,
    preview: 'Your automated assistant, ready to help',
    time: 'Now',
    unread: 0,
    messages: [createBotWelcomeMessage('vitabot-welcome')],
  },
  {
    id: 'maya',
    name: 'Maya Chen',
    initials: 'MC',
    color: 'coral',
    status: 'Online',
    preview: 'That sounds like a lovely plan!',
    time: '9:41 AM',
    unread: 2,
    messages: [
      { id: 1, from: 'them', text: 'Hey! How has your week been?', time: '9:32 AM' },
      { id: 2, from: 'you', text: 'Pretty good, finally getting some time to unwind.', time: '9:35 AM' },
      { id: 3, from: 'them', text: 'That sounds like a lovely plan!', time: '9:41 AM' },
    ],
  },
  {
    id: 'jordan',
    name: 'Jordan Lee',
    initials: 'JL',
    color: 'blue',
    status: 'Away',
    preview: 'I’ll send the details over.',
    time: 'Yesterday',
    unread: 0,
    messages: [
      { id: 1, from: 'them', text: 'I’ll send the details over.', time: 'Yesterday' },
    ],
  },
  {
    id: 'sam',
    name: 'Sam Rivera',
    initials: 'SR',
    color: 'green',
    status: 'Offline',
    preview: 'Thanks for your help 😊',
    time: 'Tuesday',
    unread: 0,
    messages: [
      { id: 1, from: 'them', text: 'Thanks for your help 😊', time: 'Tuesday' },
    ],
  },
  {
    id: 'alex',
    name: 'Alex Morgan',
    initials: 'AM',
    color: 'violet',
    status: 'Online',
    preview: 'See you soon!',
    time: 'Monday',
    unread: 0,
    messages: [{ id: 1, from: 'them', text: 'See you soon!', time: 'Monday' }],
  },
];

function DeveloperPanel() {
  return (
    <section className="developer-panel" aria-labelledby="developer-title">
      <div className="developer-panel__topline">
        <span className="creator-badge">CREATOR &amp; DEVELOPER</span>
        <span className="developer-panel__spark" aria-hidden="true">✦</span>
      </div>
      <h2 id="developer-title">DEV BY BHEES​​HAM057</h2>
      <p className="developer-panel__name">Bheesham Shastri <span>@bheesham057</span></p>
      <p className="developer-panel__intro">
        Original creator of this customized Vita-Chat experience, and its developer and maintainer.
      </p>
      <div className="developer-links">
        <a href="https://github.com/bheesham057" target="_blank" rel="noreferrer">
          <FontAwesomeIcon className="social-icon" icon={faGithub} aria-hidden="true" />
          GitHub <span className="external-arrow" aria-hidden="true">↗</span>
        </a>
        <a href="https://www.facebook.com/bheesham057" target="_blank" rel="noreferrer">
          <FontAwesomeIcon className="social-icon" icon={faFacebookF} aria-hidden="true" />
          Facebook <span className="external-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

function AboutView() {
  return (
    <section className="about-view">
      <div className="view-heading">
        <span className="eyebrow">THE PEOPLE BEHIND THE PRODUCT</span>
        <h1>About Vita-Chat</h1>
        <p>A thoughtful space for everyday conversations.</p>
      </div>
      <div className="about-product-card">
        <div className="brand-mark brand-mark--large" aria-hidden="true">v</div>
        <div>
          <h2>Vita-Chat</h2>
          <p>A lightweight chat interface concept, shaped around clarity, warmth, and connection.</p>
        </div>
      </div>
      <DeveloperPanel />
      <p className="demo-disclaimer">
        This project currently runs as a frontend demo. Conversations are sample content, and messages
        you send are kept in memory only; there is no account, server, or database connected.
      </p>
    </section>
  );
}

function SettingsView() {
  return (
    <section className="simple-view">
      <div className="view-heading">
        <span className="eyebrow">YOUR WORKSPACE</span>
        <h1>Settings</h1>
        <p>Vita-Chat is currently running in demo mode.</p>
      </div>
      <div className="settings-card">
        <span className="settings-card__icon" aria-hidden="true">◎</span>
        <div>
          <h2>Demo workspace</h2>
          <p>There are no account preferences or server settings to configure in this frontend-only version.</p>
        </div>
      </div>
      <DeveloperPanel />
    </section>
  );
}

function ActivityView() {
  return (
    <section className="simple-view">
      <div className="view-heading">
        <span className="eyebrow">UPDATES</span>
        <h1>Activity</h1>
        <p>You’re all caught up.</p>
      </div>
      <div className="empty-state empty-state--compact">
        <span className="empty-state__icon" aria-hidden="true">✓</span>
        <h2>No new activity</h2>
        <p>Notifications will appear here when activity features are connected.</p>
      </div>
      <DeveloperPanel />
    </section>
  );
}

function App() {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState('maya');
  const [query, setQuery] = useState('');
  const [section, setSection] = useState('messages');
  const [botEnabled, setBotEnabled] = useState(true);
  const [pendingBotReplies, setPendingBotReplies] = useState(0);
  const [botReplyError, setBotReplyError] = useState('');
  const botEnabledRef = useRef(true);
  const messageSequence = useRef(0);
  const pendingReplyIds = useRef(new Set());
  const repliedToMessageIds = useRef(new Set());
  const replyTimers = useRef(new Map());

  const activeConversation = conversations.find((conversation) => conversation.id === activeId);
  const filteredConversations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return conversations;
    return conversations.filter((conversation) =>
      `${conversation.name} ${conversation.preview}`.toLowerCase().includes(normalizedQuery),
    );
  }, [conversations, query]);

  useEffect(() => () => {
    replyTimers.current.forEach((timer) => window.clearTimeout(timer));
    replyTimers.current.clear();
    pendingReplyIds.current.clear();
  }, []);

  function createMessageId() {
    messageSequence.current += 1;
    return `local-${Date.now()}-${messageSequence.current}`;
  }

  function cancelPendingBotReplies() {
    replyTimers.current.forEach((timer) => window.clearTimeout(timer));
    replyTimers.current.clear();
    pendingReplyIds.current.clear();
    setPendingBotReplies(0);
  }

  function queueBotReply(message, history) {
    if (!botEnabledRef.current || repliedToMessageIds.current.has(message.id)) return;

    repliedToMessageIds.current.add(message.id);
    pendingReplyIds.current.add(message.id);
    setPendingBotReplies(pendingReplyIds.current.size);

    const timer = window.setTimeout(async () => {
      replyTimers.current.delete(message.id);
      try {
        if (!botEnabledRef.current || !pendingReplyIds.current.has(message.id)) return;

        const reply = await replyProvider.reply({
          message: message.text,
          messageId: message.id,
          history,
        });
        if (!botEnabledRef.current || !pendingReplyIds.current.has(message.id)) return;
        if (typeof reply !== 'string' || !reply.trim()) {
          throw new Error('VitaBot reply provider returned an empty response.');
        }

        const botMessage = {
          id: createMessageId(),
          from: 'them',
          source: 'bot',
          text: reply.trim(),
          time: formatMessageTime(),
        };
        setConversations((current) =>
          current.map((conversation) =>
            conversation.id === VITABOT_ID
              ? {
                ...conversation,
                messages: [...conversation.messages, botMessage],
                preview: botMessage.text,
                time: 'Now',
              }
              : conversation,
          ),
        );
        setBotReplyError('');
      } catch (error) {
        console.error('VitaBot reply provider failed:', error);
        if (botEnabledRef.current && pendingReplyIds.current.has(message.id)) {
          setBotReplyError('VitaBot couldn’t reply this time. Please try again.');
        }
      } finally {
        if (pendingReplyIds.current.delete(message.id)) {
          setPendingBotReplies(pendingReplyIds.current.size);
        }
      }
    }, 650);

    replyTimers.current.set(message.id, timer);
  }

  function selectConversation(id) {
    setActiveId(id);
    setSection('messages');
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id ? { ...conversation, unread: 0 } : conversation,
      ),
    );
  }

  function toggleBot() {
    const nextEnabled = !botEnabledRef.current;
    botEnabledRef.current = nextEnabled;
    setBotEnabled(nextEnabled);
    setBotReplyError('');
    if (!nextEnabled) cancelPendingBotReplies();
  }

  function clearBotConversation() {
    cancelPendingBotReplies();
    setBotReplyError('');
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === VITABOT_ID
          ? { ...conversation, messages: [], preview: 'Conversation cleared', time: 'Now' }
          : conversation,
      ),
    );
  }

  function startNewBotConversation() {
    cancelPendingBotReplies();
    setBotReplyError('');
    const welcomeMessage = createBotWelcomeMessage(createMessageId());
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === VITABOT_ID
          ? {
            ...conversation,
            messages: [welcomeMessage],
            preview: 'Your automated assistant, ready to help',
            time: 'Now',
          }
          : conversation,
      ),
    );
  }

  function sendMessage(text) {
    const trimmedText = typeof text === 'string' ? text.trim() : '';
    if (!trimmedText || !activeConversation) return;

    const message = {
      id: createMessageId(),
      from: 'you',
      source: 'user',
      text: trimmedText,
      time: formatMessageTime(),
    };
    const history = [...activeConversation.messages, message];
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === activeId
          ? { ...conversation, messages: [...conversation.messages, message], preview: trimmedText, time: 'Now' }
          : conversation,
      ),
    );

    if (activeConversation.isBot) {
      setBotReplyError('');
      if (botEnabledRef.current) queueBotReply(message, history);
    }
  }

  return (
    <div className={`app-shell${section === 'messages' ? ' mobile-chat-open' : ''}`}>
      <aside className="sidebar">
        <Navbar section={section} onSectionChange={setSection} />
        {(section === 'messages' || section === 'messages-list') && (
          <div className="conversation-sidebar">
            <div className="conversation-sidebar__heading">
              <div>
                <span className="eyebrow">YOUR INBOX</span>
                <h1>Messages</h1>
              </div>
              <span className="conversation-count">{conversations.length}</span>
            </div>
            <Search value={query} onChange={setQuery} />
            <Users
              conversations={filteredConversations}
              activeId={activeId}
              onSelect={selectConversation}
              query={query}
            />
            <div className="sidebar-note">Demo workspace · messages are not saved</div>
          </div>
        )}
      </aside>

      <main className={`main-content${['about', 'settings', 'activity'].includes(section) ? ' main-content--visible' : ''}`}>
        {section === 'messages' && activeConversation && (
          <Chatroom
            conversation={activeConversation}
            onSendMessage={sendMessage}
            onBack={() => setSection('messages-list')}
            botEnabled={botEnabled}
            botReplyError={botReplyError}
            isBotTyping={pendingBotReplies > 0}
            onToggleBot={toggleBot}
            onClearConversation={clearBotConversation}
            onNewConversation={startNewBotConversation}
          />
        )}
        {section === 'messages-list' && (
          <div className="mobile-list-view">
            <span className="eyebrow">YOUR INBOX</span>
            <h1>Choose a conversation</h1>
            <p>Select a person from the list to start chatting.</p>
            <button type="button" className="primary-button" onClick={() => setSection('messages')}>
              Back to conversations
            </button>
          </div>
        )}
        {section === 'about' && <AboutView />}
        {section === 'settings' && <SettingsView />}
        {section === 'activity' && <ActivityView />}
      </main>
    </div>
  );
}

export default App;
