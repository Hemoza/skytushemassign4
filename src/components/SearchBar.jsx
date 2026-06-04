import { useState } from 'react';

function SearchBar({ onSearch, disabled }) {
  const [city, setCity] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(city);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label htmlFor="city-search">City name</label>
      <div className="search-row">
        <input
          id="city-search"
          type="text"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Search city..."
          disabled={disabled}
          autoComplete="off"
        />
        <button type="submit" disabled={disabled}>
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
