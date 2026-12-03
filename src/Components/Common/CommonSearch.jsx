import { SearchIcon } from "./CommonIcons";

function CommonSearch({
  value,
  onChange,
  placeholder = "Search..."
}) {
  return (
    <div className="search-wrap">
      <input
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
      />

      <span className="search-icon">
        <SearchIcon />
      </span>
    </div>
  );
}

export default CommonSearch;