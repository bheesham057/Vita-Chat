import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

function Search({ value, onChange }) {
  return (
    <label className="search-field">
      <FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden="true" />
      <input
        aria-label="Search conversations"
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search conversations"
        type="search"
        value={value}
      />
      <kbd>/</kbd>
    </label>
  );
}

export default Search;
