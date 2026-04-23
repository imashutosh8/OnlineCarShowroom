import { useState, useEffect } from 'react';
import { getAllCars } from '../services/carService';
import CarCard from '../components/CarCard';
import { Search } from 'lucide-react';

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await getAllCars();
        // Backend returns Page object: { content: [...], ... }
        setCars(data.content || []);
      } catch (error) {
        console.error('Failed to fetch cars', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  const filteredCars = cars.filter(car => 
    car.brand.toLowerCase().includes(searchTerm.toLowerCase()) || 
    car.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '2rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
          Find Your Dream Car
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Browse our exclusive collection of premium vehicles. Experience luxury, performance, and unmatched quality.
        </p>
      </header>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '3rem'
      }}>
        <div className="glass-panel" style={{
          display: 'flex',
          alignItems: 'center',
          padding: '0.5rem 1rem',
          width: '100%',
          maxWidth: '500px',
          borderRadius: '50px'
        }}>
          <Search color="var(--text-secondary)" size={20} />
          <input 
            type="text" 
            placeholder="Search by brand or model..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              padding: '0.5rem 1rem',
              width: '100%',
              outline: 'none',
              fontSize: '1rem'
            }}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--accent-blue)' }}>Loading premium vehicles...</div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {filteredCars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
          
          {filteredCars.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem' }}>
              No vehicles found matching your search.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
