import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBell,
  faCommentDots,
  faGear,
  faCircleInfo,
} from '@fortawesome/free-solid-svg-icons';

const navigation = [
  { id: 'messages', label: 'Messages', icon: faCommentDots },
  { id: 'activity', label: 'Activity', icon: faBell },
  { id: 'settings', label: 'Settings', icon: faGear },
  { id: 'about', label: 'About the developer', icon: faCircleInfo },
];

function Navbar({ section, onSectionChange }) {
  const activeSection = section === 'messages-list' ? 'messages' : section;

  return (
    <div className="primary-sidebar">
      <a
        className="brand-lockup"
        href="#messages"
        onClick={(event) => {
          event.preventDefault();
          onSectionChange('messages');
        }}
      >
        <span className="brand-mark" aria-hidden="true">v</span>
        <span className="brand-name">vita<span>-chat</span></span>
      </a>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <button
            className={`nav-item${activeSection === item.id ? ' nav-item--active' : ''}`}
            key={item.id}
            type="button"
            aria-current={activeSection === item.id ? 'page' : undefined}
            onClick={() => onSectionChange(item.id)}
          >
            <FontAwesomeIcon icon={item.icon} aria-hidden="true" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-profile">
        <div className="profile-avatar" aria-hidden="true">BS</div>
        <div className="profile-copy">
          <span>Bheesham Shastri</span>
          <small>Project creator</small>
        </div>
        <span className="profile-status" title="Demo workspace" />
      </div>
    </div>
  );
}

export default Navbar;
