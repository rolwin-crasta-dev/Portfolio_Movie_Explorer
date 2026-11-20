export default function SearchBar({ searchQuery, onSearchChange, onReset }) {
  return (
    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Search movies by title..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      {searchQuery && (
        <button className="btn-reset" onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}