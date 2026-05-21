import React, { useState } from 'react';
import users from './users';
import { Link } from 'react-router-dom';

function Nav() {
  const [searchTerm, setSearchTerm] = useState(''); 
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Handle search input change and filter users based on the search term
   
  const handleSearchClick = () => {
    const results = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(results);
    setShowResults(true);
  };

  // Handle blur event to close the dropdown after a delay
  // This prevents the dropdown from closing immediately when clicking on a result  

  const handleBlur = () => {
    setTimeout(() => setShowResults(false), 150);
  };

  return (
    <header className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-top">
        <h1 className="logo"> <Link to="/" className="my-link"> <img src="/pablogo.png" alt="" width="100" /> </Link> </h1>

        <button
          className="hamburger"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(prev => !prev)}
        >
          ☰
        </button>
      </div>

      <div className={`navbar-content ${menuOpen ? 'open' : ''}`}>
        <nav>
          <ul className="nav-links">
            < Link to="/About" className="my-link">About_Me</Link>
            < Link to="/Services" className="my-link">Services</Link>
            < Link to="/Contact" className="my-link">Contact</Link>
          </ul>
        </nav>

        <form
          className="search-container"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            handleSearchClick();
          }}
        >
          <label htmlFor="user-search" className="visually-hidden"></label>
          <input
            id="user-search"
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            onFocus={() => setShowResults(false)}
            onBlur={handleBlur}
            className="search-input"
          />
          <button type="submit" className="search-button">🔍 Search</button>

          {showResults && (
            <ul className="search-dropdown">
              {filteredUsers.length > 0 ? (
                filteredUsers.map(user => (
                  <li key={user.id} className="dropdown-item">
                    {user.name}
                  </li>
                ))
              ) : (
                <li className="no-results">No results found</li>
              )}
            </ul>
          )}
        </form>
      </div>
    </header>
  );
}

export default Nav;
