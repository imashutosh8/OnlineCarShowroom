import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Car, User, LogOut, LogIn, UserPlus, Shield } from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const linkStyle = {
    transition: 'var(--transition-fast)',
    padding: '0.4rem 0.75rem',
    borderRadius: '6px'
  };

  return (
    <nav className="glass-panel" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      margin: '1rem',
      position: 'sticky',
      top: '1rem',
      zIndex: 100
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.2rem' }}>
        <Car size={24} color="var(--accent-blue)" />
        <span className="gradient-text">AutoLux Showroom</span>
      </Link>

      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <Link to="/" style={linkStyle}
          onMouseEnter={(e) => e.target.style.background = 'var(--bg-secondary)'}
          onMouseLeave={(e) => e.target.style.background = 'transparent'}
        >Catalog</Link>
        
        {isAuthenticated ? (
          <>
            <Link to="/dashboard" style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-secondary)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <User size={16} /> Dashboard
            </Link>
            {isAdmin && (
              <Link to="/admin" style={{ ...linkStyle, color: 'var(--accent-neon)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(6, 182, 212, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <Shield size={16} /> Admin
              </Link>
            )}
            <button 
              onClick={handleLogout}
              style={{
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid transparent',
                color: 'var(--danger)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.95rem',
                padding: '0.4rem 0.75rem',
                borderRadius: '6px',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--danger)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
            >
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              background: 'var(--accent-blue)',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontWeight: '500',
              boxShadow: 'var(--shadow-glow)',
              transition: 'var(--transition-fast)'
            }}>
              <LogIn size={16} /> Login
            </Link>
            <Link to="/register" style={{
              border: '1px solid var(--accent-blue)',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontWeight: '500',
              transition: 'var(--transition-fast)',
              color: 'var(--accent-blue)'
            }}>
              <UserPlus size={16} /> Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
