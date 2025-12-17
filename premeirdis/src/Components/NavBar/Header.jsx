import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import logoImage from '../../assets/images/logo.png';
import { useNavigation } from '../../hooks/useNavigation';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { navigationItems, loading, error } = useNavigation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleNavigation = (path) => {
    navigate(path);
    closeMenu();
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <header className="header">
      <div className="header-container">
        <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          <span className="material-symbols-outlined">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>

        <div className="logo">
          <Link to="/" onClick={closeMenu}>
            <img src={logoImage} alt="Premier Logo" className="logo-full" />
          </Link>
        </div>

        {isMenuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          {loading ? (
            <div className="nav-loading">Loading...</div>
          ) : error ? (
            <div className="nav-error">Navigation unavailable</div>
          ) : (
            navigationItems.map((item, index) => {
              const isExternal = item.url.startsWith('http');
              
              if (item.type === 'button-primary') {
                return (
                  <button 
                    key={index}
                    className="btn-free-trial" 
                    onClick={() => handleNavigation(item.url)}
                  >
                    {item.label}
                  </button>
                );
              }
              
              if (item.type === 'button-secondary') {
                return (
                  <button 
                    key={index}
                    className="btn-secondary" 
                    onClick={() => handleNavigation(item.url)}
                  >
                    {item.label}
                  </button>
                );
              }
              
              // Regular link
              if (isExternal) {
                return (
                  <a 
                    key={index}
                    href={item.url} 
                    className="nav-link"
                    target={item.openInNewTab ? "_blank" : "_self"}
                    rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                );
              }
              
              return (
                <Link 
                  key={index}
                  to={item.url} 
                  className="nav-link" 
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              );
            })
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;