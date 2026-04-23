import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCarById } from '../services/carService';
import { placeOrder } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, ArrowLeft, Fuel, Settings, Calendar, Check, PackageCheck, PackageX } from 'lucide-react';

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);
  const [bought, setBought] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const data = await getCarById(id);
        setCar(data);
      } catch (err) {
        setError('Failed to load car details.');
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  const inStock = car?.inStock !== false && (car?.quantity === undefined || car?.quantity === null || car?.quantity > 0);

  const handleBuy = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!inStock) return;
    setBuying(true);
    setError('');
    try {
      await placeOrder([car.id]);
      setBought(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setBuying(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--accent-blue)' }}>
        Loading car details...
      </div>
    );
  }

  if (!car) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--danger)' }}>
        {error || 'Car not found.'}
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate('/')}
        style={{
          background: 'none', border: 'none', color: 'var(--text-secondary)',
          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
          fontSize: '1rem', marginBottom: '2rem'
        }}
      >
        <ArrowLeft size={18} /> Back to Catalog
      </button>

      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        {/* Car Image */}
        <div style={{
          height: '350px',
          background: car.imageUrl 
            ? `url(http://localhost:8085${car.imageUrl}) center/cover`
            : 'linear-gradient(135deg, #151A22, #1e2530)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          {!car.imageUrl && (
            <span style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>No Image Available</span>
          )}
          {/* Stock badge on image */}
          <div style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: inStock ? 'rgba(16, 185, 129, 0.9)' : 'rgba(239, 68, 68, 0.9)',
            color: 'white',
            padding: '6px 14px',
            borderRadius: '50px',
            fontSize: '0.85rem',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backdropFilter: 'blur(4px)'
          }}>
            {inStock ? <PackageCheck size={16} /> : <PackageX size={16} />}
            {inStock ? 'In Stock' : 'Out of Stock'}
          </div>
        </div>

        {/* Car Info */}
        <div style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{car.brand} {car.model}</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>{car.description || 'Premium vehicle from our exclusive collection.'}</p>
            </div>
            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent-blue)' }}>
              ₹{car.price?.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Specs Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem',
            margin: '2rem 0',
            padding: '1.5rem',
            background: 'var(--bg-secondary)',
            borderRadius: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Fuel size={20} color="var(--accent-neon)" />
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Fuel Type</p>
                <p style={{ fontWeight: '500' }}>{car.fuelType}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Settings size={20} color="var(--accent-neon)" />
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Transmission</p>
                <p style={{ fontWeight: '500' }}>{car.transmission || 'N/A'}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Calendar size={20} color="var(--accent-neon)" />
              <div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Model Year</p>
                <p style={{ fontWeight: '500' }}>{car.modelYear}</p>
              </div>
            </div>
          </div>

          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid var(--danger)',
              color: 'var(--danger)',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '0.9rem',
              textAlign: 'center',
              marginBottom: '1rem'
            }}>
              {error}
            </div>
          )}

          {bought ? (
            <div style={{
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid var(--success)',
              color: 'var(--success)',
              padding: '1rem',
              borderRadius: '12px',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              fontSize: '1.1rem',
              fontWeight: '600'
            }}>
              <Check size={24} /> Order placed! Waiting for admin approval 🎉
            </div>
          ) : (
            <button
              onClick={handleBuy}
              disabled={buying || !inStock}
              style={{
                width: '100%',
                background: !inStock 
                  ? 'rgba(100, 100, 100, 0.3)' 
                  : 'linear-gradient(135deg, var(--accent-blue), var(--accent-neon))',
                color: !inStock ? 'var(--text-secondary)' : 'white',
                border: !inStock ? '1px solid var(--border-light)' : 'none',
                padding: '1rem',
                borderRadius: '12px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: (buying || !inStock) ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                transition: 'var(--transition-fast)',
                opacity: buying ? 0.7 : 1
              }}
            >
              {!inStock ? (
                <><PackageX size={20} /> Out of Stock</>
              ) : (
                <><ShoppingCart size={20} /> {buying ? 'Placing Order...' : 'Buy Now'}</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
