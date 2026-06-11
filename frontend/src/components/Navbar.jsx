import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { LogOut, Bookmark, Home } from 'lucide-react';
import { logout } from '../redux/slices/authSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleLogout() {
    dispatch(logout());
    navigate('/login');
  }

  function handleBookmarks() {
    navigate('/bookmarks');
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-brand">
        <span className="navbar-logo">SkillsAura</span>
        <span className="navbar-tagline">Learn Smarter</span>
      </div>

      <div className="navbar-center">
        <div className="navbar-link" onClick={() => navigate('/')}>
          <Home size={20} />
          <span>Feed</span>
        </div>
        <div className="navbar-link" onClick={handleBookmarks}>
          <Bookmark size={20} />
          <span>Bookmarks</span>
        </div>
      </div>

      <div className="navbar-actions">
        {user ? (
          <>
            <div className="navbar-user">
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                }}
              >
                {(user.full_name || user.email).charAt(0).toUpperCase()}
              </div>
              <span>{user.full_name || user.email}</span>
            </div>
            <button
              className="navbar-logout"
              onClick={handleLogout}
              aria-label="Logout"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </>
        ) : null}
      </div>
    </nav>
  );
}
