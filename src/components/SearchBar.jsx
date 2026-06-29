function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search by First Name, Last Name or Email..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
