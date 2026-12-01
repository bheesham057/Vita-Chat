import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft,
  faEllipsis,
  faPaperPlane,
  faPhone,
  faPlus,
  faRobot,
  faTrashCan,
  faVideo,
} from '@fortawesome/free-solid-svg-icons';

function Chatroom({
  conversation,
  onSendMessage,
  onBack,
  botEnabled,
  botReplyError,
  isBotTyping,
  onToggleBot,
  onClearConversation,
  onNewConversation,
}) {
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const messagesEnd = messagesEndRef.current;
    if (typeof messagesEnd?.scrollIntoView === 'function') {
      messagesEnd.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [conversation.messages, isBotTyping]);

  function handleSubmit(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    onSendMessage(message);
    setDraft('');
  }

  return (
    <section className="chat-panel" aria-label={`Conversation with ${conversation.name}`}>
      <header className="chat-header">
        <button className="mobile-back-button" type="button" onClick={onBack} aria-label="Back to conversations">
          <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
        </button>
        <span className={`person-avatar person-avatar--${conversation.color}`} aria-hidden="true">
          {conversation.isBot ? <FontAwesomeIcon icon={faRobot} /> : conversation.initials}
          {conversation.status === 'Online' && <span className="online-indicator" />}
        </span>
        <div className="chat-contact">
          <h1>{conversation.name}</h1>
          {conversation.isBot ? (
            <div className="bot-contact-meta">
              <span className={`contact-status${botEnabled ? ' contact-status--online' : ''}`}>
                <span /> VitaBot is {botEnabled ? 'online' : 'paused'}
              </span>
              <span className="automated-label">Automated Assistant</span>
            </div>
          ) : (
            <span className={`contact-status${conversation.status === 'Online' ? ' contact-status--online' : ''}`}>
              <span /> {conversation.status}
            </span>
          )}
        </div>
        {conversation.isBot ? (
          <div className="bot-controls" aria-label="VitaBot controls">
            <button
              className={`bot-toggle${botEnabled ? ' bot-toggle--enabled' : ''}`}
              type="button"
              aria-pressed={botEnabled}
              onClick={onToggleBot}
            >
              <span className="bot-toggle__indicator" />
              <span>Auto-reply {botEnabled ? 'on' : 'off'}</span>
            </button>
            <button
              className="bot-icon-button"
              type="button"
              aria-label="Clear VitaBot conversation"
              title="Clear conversation"
              onClick={onClearConversation}
            >
              <FontAwesomeIcon icon={faTrashCan} aria-hidden="true" />
            </button>
            <button
              className="bot-icon-button"
              type="button"
              aria-label="Start a new VitaBot conversation"
              title="New conversation"
              onClick={onNewConversation}
            >
              <FontAwesomeIcon icon={faPlus} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="chat-header-actions" aria-label="Conversation actions">
            <button type="button" aria-label="Voice call unavailable in demo" title="Unavailable in demo" disabled>
              <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Video call unavailable in demo" title="Unavailable in demo" disabled>
              <FontAwesomeIcon icon={faVideo} aria-hidden="true" />
            </button>
            <button type="button" aria-label="More conversation options unavailable in demo" title="Unavailable in demo" disabled>
              <FontAwesomeIcon icon={faEllipsis} aria-hidden="true" />
            </button>
          </div>
        )}
      </header>

      <div className="chat-demo-banner">
        <span aria-hidden="true">✦</span>
        {conversation.isBot
          ? 'VitaBot uses free, local rule-based replies. Messages stay in this demo.'
          : 'Demo conversation — messages you send are temporary and won’t be saved.'}
      </div>

      <div className="message-history" aria-live="polite">
        {conversation.messages.length > 0 ? (
          <>
            <div className="day-divider"><span>Recent messages</span></div>
            {conversation.messages.map((message, index) => {
              const previousMessage = conversation.messages[index - 1];
              const showAuthor = !previousMessage || previousMessage.from !== message.from;
              return (
                <div
                  className={`message-row message-row--${message.from}`}
                  data-source={message.source || (message.from === 'you' ? 'user' : 'contact')}
                  key={message.id}
                >
                  {message.from === 'them' && showAuthor && (
                    <span className={`message-avatar person-avatar--${conversation.color}`} aria-hidden="true">
                      {conversation.isBot
                        ? <FontAwesomeIcon icon={faRobot} />
                        : conversation.initials}
                    </span>
                  )}
                  {message.from === 'them' && !showAuthor && <span className="message-avatar-spacer" />}
                  <div className="message-content">
                    {message.from === 'them' && showAuthor && (
                      <span className="message-author">{message.source === 'bot' ? 'VitaBot' : conversation.name}</span>
                    )}
                    <div className={`message-bubble message-bubble--${message.from}`}>{message.text}</div>
                    <time className="message-time">{message.time}</time>
                  </div>
                </div>
              );
            })}
          </>
        ) : (
          <div className="bot-empty-state">
            <span className="bot-empty-state__icon"><FontAwesomeIcon icon={faRobot} aria-hidden="true" /></span>
            <strong>Conversation cleared</strong>
            <span>Send a message when you’re ready to start again.</span>
          </div>
        )}
        {conversation.isBot && isBotTyping && (
          <div className="message-row bot-typing" role="status" aria-label="VitaBot is typing">
            <span className="message-avatar person-avatar--bot" aria-hidden="true">
              <FontAwesomeIcon icon={faRobot} />
            </span>
            <span className="typing-indicator" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="sr-only">VitaBot is typing</span>
          </div>
        )}
      </div>
      {conversation.isBot && botReplyError && (
        <p className="bot-reply-error" role="alert">{botReplyError}</p>
      )}

      <form className="composer" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="message-composer">Write a message</label>
        <input
          autoComplete="off"
          id="message-composer"
          onChange={(event) => setDraft(event.target.value)}
          placeholder={`Message ${conversation.name.split(' ')[0]}…`}
          value={draft}
        />
        <span className="composer-hint">Enter to send</span>
        <button className="send-button" type="submit" disabled={!draft.trim()} aria-label="Send message">
          <FontAwesomeIcon icon={faPaperPlane} aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}

export default Chatroom;
