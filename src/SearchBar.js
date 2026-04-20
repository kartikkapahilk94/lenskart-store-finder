function SearchBar({ searchText, setSearchText, onSearch }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '0' }}>
      <input
        type="text"
        placeholder="Search by city — Mumbai, Delhi, Bangalore, Chennai..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch()}
        style={{
          width: '440px',
          padding: '14px 20px',
          fontSize: '15px',
          border: 'none',
          borderRadius: '8px 0 0 8px',
          outline: 'none',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
        }}
      />
      <button
        onClick={onSearch}
        style={{
          padding: '14px 28px',
          backgroundColor: '#64AF44',
          color: 'white',
          border: 'none',
          borderRadius: '0 8px 8px 0',
          fontSize: '15px',
          fontWeight: '600',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
        }}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;