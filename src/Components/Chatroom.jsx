import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faPaperPlane, faEllipsis, faPhone, faVideo } from '@fortawesome/free-solid-svg-icons';

function Chatroom({ conversation, onSendMessage, onBack }) {
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const messagesEnd = messagesEndRef.current;
    if (typeof messagesEnd?.scrollIntoView === 'function') {
      messagesEnd.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [conversation.messages]);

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
          {conversation.initials}
          {conversation.status === 'Online' && <span className="online-indicator" />}
        </span>
        <div className="chat-contact">
          <h1>{conversation.name}</h1>
          <span className={`contact-status${conversation.status === 'Online' ? ' contact-status--online' : ''}`}>
            <span /> {conversation.status}
          </span>
        </div>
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
      </header>

      <div className="chat-demo-banner">
        <span aria-hidden="true">✦</span>
        Demo conversation — messages you send are temporary and won’t be saved.
      </div>

      <div className="message-history" aria-live="polite">
        <div className="day-divider"><span>Recent messages</span></div>
        {conversation.messages.map((message, index) => {
          const previousMessage = conversation.messages[index - 1];
          const showAuthor = !previousMessage || previousMessage.from !== message.from;
          return (
            <div className={`message-row message-row--${message.from}`} key={message.id}>
              {message.from === 'them' && showAuthor && (
                <span className={`message-avatar person-avatar--${conversation.color}`} aria-hidden="true">
                  {conversation.initials}
                </span>
              )}
              {message.from === 'them' && !showAuthor && <span className="message-avatar-spacer" />}
              <div className="message-content">
                <div className={`message-bubble message-bubble--${message.from}`}>{message.text}</div>
                <time className="message-time">{message.time}</time>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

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
