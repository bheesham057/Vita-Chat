import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRobot } from '@fortawesome/free-solid-svg-icons';

function Users({ conversations, activeId, onSelect, query }) {
  if (conversations.length === 0) {
    return (
      <div className="conversation-empty">
        <span aria-hidden="true">⌕</span>
        <p>No conversations match “{query}”.</p>
      </div>
    );
  }

  return (
    <div className="conversation-list" aria-label="Conversations">
      {conversations.map((conversation) => (
        <button
          className={`conversation-item${activeId === conversation.id ? ' conversation-item--active' : ''}`}
          key={conversation.id}
          type="button"
          onClick={() => onSelect(conversation.id)}
          aria-current={activeId === conversation.id ? 'true' : undefined}
        >
          <span className={`person-avatar person-avatar--${conversation.color}`} aria-hidden="true">
            {conversation.isBot ? <FontAwesomeIcon icon={faRobot} /> : conversation.initials}
            {conversation.status === 'Online' && <span className="online-indicator" />}
          </span>
          <span className="conversation-item__body">
            <span className="conversation-item__top">
              <span className="conversation-title">
                <span className="conversation-name">{conversation.name}</span>
                {conversation.isBot && <span className="bot-list-badge">BOT</span>}
              </span>
              <time>{conversation.time}</time>
            </span>
            <span className="conversation-item__bottom">
              <span className="conversation-preview">{conversation.preview}</span>
              {conversation.unread > 0 && <span className="unread-count">{conversation.unread}</span>}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

export default Users;
