import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserOrders } from '../services/orderService';
import { LogOut, Package, ShoppingCart, Clock, CheckCircle, XCircle } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getUserOrders();
        setOrders(data || []);
      } catch {
        // no orders yet
      } finally {
        setLoadingOrders(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    const styles = {
      PENDING: { bg: 'rgba(234, 179, 8, 0.2)', color: '#EAB308', icon: <Clock size={14} />, label: 'Pending Approval' },
      APPROVED: { bg: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)', icon: <CheckCircle size={14} />, label: 'Approved' },
      REJECTED: { bg: 'rgba(239, 68, 68, 0.2)', color: 'var(--danger)', icon: <XCircle size={14} />, label: 'Rejected' },
      COMPLETED: { bg: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)', icon: <CheckCircle size={14} />, label: 'Completed' }
    };
    const s = styles[status] || styles.PENDING;
    return (
      <span style={{
        background: s.bg,
        color: s.color,
        padding: '0.2rem 0.6rem',
        borderRadius: '50px',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.3rem'
      }}>
        {s.icon} {s.label}
      </span>
    );
  };

  return (
    <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome back, {user?.firstName || user?.email}</p>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '2rem'
      }}>
        {/* Profile Card */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--accent-blue)' }}>Profile Information</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Name</span>
              <p style={{ fontSize: '1.1rem' }}>{user?.firstName} {user?.lastName}</p>
            </div>
            <div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email</span>
              <p style={{ fontSize: '1.1rem' }}>{user?.email}</p>
            </div>
            <div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Role</span>
              <p style={{ 
                display: 'inline-block',
                background: user?.role === 'ADMIN' ? 'rgba(6, 182, 212, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                color: user?.role === 'ADMIN' ? 'var(--accent-neon)' : 'var(--accent-blue)',
                padding: '0.25rem 0.75rem',
                borderRadius: '50px',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                marginTop: '0.25rem'
              }}>
                {user?.role}
              </p>
            </div>
            
            <button 
              onClick={logout}
              style={{
                marginTop: '1rem',
                background: 'rgba(239, 68, 68, 0.1)',
                color: 'var(--danger)',
                border: '1px solid var(--danger)',
                padding: '0.75rem',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'var(--transition-fast)',
                fontSize: '0.95rem'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
            >
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </div>

        {/* My Orders */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingCart size={22} /> My Orders
          </h2>
          
          {loadingOrders ? (
            <p style={{ color: 'var(--text-secondary)' }}>Loading orders...</p>
          ) : orders.length === 0 ? (
            <div style={{ 
              height: '200px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '1rem',
              border: '1px dashed var(--border-light)',
              borderRadius: '8px',
              color: 'var(--text-secondary)'
            }}>
              <Package size={32} />
              You haven't placed any orders yet.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {orders.map(order => (
                <div key={order.id} style={{
                  background: 'var(--bg-secondary)',
                  padding: '1rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border-light)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600' }}>Order #{order.id}</span>
                    {getStatusBadge(order.status)}
                  </div>
                  {order.items?.map(item => (
                    <p key={item.id} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      {item.carBrand} {item.carModel} — ₹{item.priceAtPurchase?.toLocaleString('en-IN')}
                    </p>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                    <p style={{ color: 'var(--accent-blue)', fontWeight: '600', fontSize: '1.1rem' }}>
                      ₹{order.totalAmount?.toLocaleString('en-IN')}
                    </p>
                    {order.orderDate && (
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        {new Date(order.orderDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
