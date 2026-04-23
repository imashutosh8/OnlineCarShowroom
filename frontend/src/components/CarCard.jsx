import { Link } from 'react-router-dom';

const CarCard = ({ car, isAdmin }) => {
  const inStock = car.inStock !== false && (car.quantity === undefined || car.quantity === null || car.quantity > 0);

  return (
    <div className="glass-panel animate-fade-in" style={{
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      transition: 'var(--transition-normal)',
      cursor: 'pointer',
      opacity: inStock ? 1 : 0.6
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-glow)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
    }}
    >
      <div style={{
        height: '200px',
        background: 'var(--bg-secondary)',
        backgroundImage: car.imageUrl ? `url(http://localhost:8085${car.imageUrl})` : 'linear-gradient(45deg, #151A22, #1e2530)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '10px',
          background: 'var(--bg-glass)',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '0.8rem',
          fontWeight: 'bold'
        }}>
          {car.modelYear}
        </div>
        {/* Stock badge */}
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: inStock ? 'rgba(16, 185, 129, 0.85)' : 'rgba(239, 68, 68, 0.85)',
          color: 'white',
          padding: '4px 10px',
          borderRadius: '50px',
          fontSize: '0.75rem',
          fontWeight: 'bold',
          backdropFilter: 'blur(4px)'
        }}>
          {inStock ? '● In Stock' : '● Out of Stock'}
        </div>
      </div>
      
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{car.brand} {car.model}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          {car.fuelType} • {car.transmission}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--accent-blue)' }}>
            ₹{car.price?.toLocaleString('en-IN')}
          </span>
          
          <Link to={`/cars/${car.id}`} style={{
            background: 'var(--bg-secondary)',
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            fontSize: '0.9rem',
            border: '1px solid var(--border-light)',
            transition: 'var(--transition-fast)'
          }}
          onMouseEnter={(e) => e.target.style.background = 'var(--accent-blue)'}
          onMouseLeave={(e) => e.target.style.background = 'var(--bg-secondary)'}
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
