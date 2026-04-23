import { useState, useEffect } from 'react';
import { createCar, getAllCars, deleteCar, uploadCarImage, getAdminStats, updateCar } from '../services/carService';
import { getAllOrders, updateOrderStatus } from '../services/orderService';
import { Plus, Trash2, Package, Car, Upload, CheckCircle, XCircle, Clock, BarChart3, TrendingUp, ShoppingCart, Warehouse, Pencil, X, Save } from 'lucide-react';

const StatCard = ({ icon, label, value, color, sub }) => (
  <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
    <div style={{ background: `${color}22`, padding: '0.75rem', borderRadius: '12px', display: 'flex' }}>{icon}</div>
    <div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{label}</p>
      <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color }}>{value}</p>
      {sub && <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{sub}</p>}
    </div>
  </div>
);

const Badge = ({ status }) => {
  const m = { PENDING: ['#EAB308', <Clock size={12}/>], APPROVED: ['var(--success)', <CheckCircle size={12}/>], REJECTED: ['var(--danger)', <XCircle size={12}/>], COMPLETED: ['var(--success)', <CheckCircle size={12}/>] };
  const [c, i] = m[status] || m.PENDING;
  return <span style={{ background: `${c}22`, color: c, padding: '0.2rem 0.6rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>{i} {status}</span>;
};

const AdminPanel = () => {
  const [cars, setCars] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ text: '', type: '' });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [carForm, setCarForm] = useState({ brand: '', model: '', modelYear: '', price: '', fuelType: 'Petrol', transmission: 'Automatic', description: '', quantity: '1' });
  const [editCar, setEditCar] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const c = await getAllCars(); setCars(c?.content || []);
      try { setOrders(await getAllOrders() || []); } catch {}
      try { setStats(await getAdminStats()); } catch {}
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleImageChange = (e) => {
    const f = e.target.files[0];
    if (f) { setImageFile(f); const r = new FileReader(); r.onloadend = () => setImagePreview(r.result); r.readAsDataURL(f); }
  };

  const handleAddCar = async (e) => {
    e.preventDefault(); setMsg({ text: '', type: '' });
    try {
      const car = await createCar({ ...carForm, modelYear: parseInt(carForm.modelYear), price: parseFloat(carForm.price), quantity: parseInt(carForm.quantity) || 1 });
      if (imageFile && car?.id) { try { await uploadCarImage(car.id, imageFile); } catch {} }
      setMsg({ text: 'Car added!', type: 'success' });
      setCarForm({ brand: '', model: '', modelYear: '', price: '', fuelType: 'Petrol', transmission: 'Automatic', description: '', quantity: '1' });
      setImageFile(null); setImagePreview(null); setShowAddForm(false); fetchData();
    } catch (err) { setMsg({ text: err.response?.data?.message || 'Failed to add car', type: 'error' }); }
  };

  const handleDeleteCar = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try { await deleteCar(id); setMsg({ text: `"${name}" deleted.`, type: 'success' }); fetchData(); }
    catch (err) { setMsg({ text: err.response?.data?.message || 'Failed', type: 'error' }); }
  };

  const openEditModal = (car) => {
    setEditCar(car);
    setEditForm({ brand: car.brand, model: car.model, modelYear: String(car.modelYear), price: String(car.price), fuelType: car.fuelType, transmission: car.transmission || 'Automatic', description: car.description || '', quantity: String(car.quantity ?? 1) });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault(); setMsg({ text: '', type: '' });
    try {
      await updateCar(editCar.id, { ...editForm, modelYear: parseInt(editForm.modelYear), price: parseFloat(editForm.price), quantity: parseInt(editForm.quantity) || 1 });
      setMsg({ text: `"${editForm.brand} ${editForm.model}" updated!`, type: 'success' });
      setEditCar(null); fetchData();
    } catch (err) { setMsg({ text: err.response?.data?.message || 'Failed to update', type: 'error' }); }
  };

  const handleStatus = async (id, status) => {
    try { await updateOrderStatus(id, status); setMsg({ text: `Order #${id} ${status.toLowerCase()}.`, type: 'success' }); fetchData(); }
    catch (err) { setMsg({ text: err.response?.data?.message || 'Failed', type: 'error' }); }
  };

  const inp = { background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', padding: '0.75rem 1rem', borderRadius: '8px', color: 'var(--text-primary)', outline: 'none', width: '100%', fontSize: '1rem', fontFamily: 'inherit' };
  const tabBtn = (t, icon, label) => (
    <button key={t} onClick={() => setActiveTab(t)} style={{ background: activeTab === t ? 'var(--accent-blue)' : 'transparent', color: activeTab === t ? 'white' : 'var(--text-secondary)', border: activeTab === t ? 'none' : '1px solid var(--border-light)', padding: '0.65rem 1.25rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '500', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'var(--transition-fast)' }}>
      {icon} {label}
      {t === 'orders' && orders.filter(o => o.status === 'PENDING').length > 0 && <span style={{ background: 'var(--danger)', color: 'white', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 'bold' }}>{orders.filter(o => o.status === 'PENDING').length}</span>}
    </button>
  );

  const maxRev = stats?.monthlySalesChart ? Math.max(...stats.monthlySalesChart.map(m => m.revenue), 1) : 1;

  return (
    <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Admin Panel</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Manage inventory, orders & analytics</p>

      {msg.text && <div style={{ background: msg.type === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', border: `1px solid ${msg.type === 'success' ? 'var(--success)' : 'var(--danger)'}`, color: msg.type === 'success' ? 'var(--success)' : 'var(--danger)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem' }}>{msg.type === 'success' ? '✅' : '❌'} {msg.text}</div>}

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {tabBtn('dashboard', <BarChart3 size={16}/>, 'Dashboard')}
        {tabBtn('cars', <Car size={16}/>, 'Inventory')}
        {tabBtn('orders', <Package size={16}/>, 'Orders')}
      </div>

      {/* DASHBOARD TAB */}
      {activeTab === 'dashboard' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <StatCard icon={<Warehouse size={22} color="var(--accent-blue)"/>} label="Cars In Stock" value={stats?.totalCarsInStock ?? 0} color="var(--accent-blue)" />
            <StatCard icon={<ShoppingCart size={22} color="var(--success)"/>} label="Cars Sold" value={stats?.totalCarsSold ?? 0} color="var(--success)" />
            <StatCard icon={<TrendingUp size={22} color="var(--accent-neon)"/>} label="Total Revenue" value={`₹${(stats?.totalRevenue ?? 0).toLocaleString('en-IN')}`} color="var(--accent-neon)" />
            <StatCard icon={<Clock size={22} color="#EAB308"/>} label="Pending Orders" value={stats?.pendingOrders ?? 0} color="#EAB308" />
          </div>

          {/* Monthly & Yearly */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--accent-blue)' }}>📅 This Month</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div><p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Sales</p><p style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{stats?.monthlySales ?? 0} cars</p></div>
                <div style={{ textAlign: 'right' }}><p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Revenue</p><p style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--accent-neon)' }}>₹{(stats?.monthlyRevenue ?? 0).toLocaleString('en-IN')}</p></div>
              </div>
            </div>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--accent-blue)' }}>📆 This Year</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div><p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Sales</p><p style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{stats?.yearlySales ?? 0} cars</p></div>
                <div style={{ textAlign: 'right' }}><p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Revenue</p><p style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--accent-neon)' }}>₹{(stats?.yearlyRevenue ?? 0).toLocaleString('en-IN')}</p></div>
              </div>
            </div>
          </div>

          {/* Orders Summary */}
          <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Order Summary</h3>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 12, borderRadius: '50%', background: '#EAB308' }}/> Pending: <b>{stats?.pendingOrders ?? 0}</b></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--success)' }}/> Approved: <b>{stats?.approvedOrders ?? 0}</b></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--danger)' }}/> Rejected: <b>{stats?.rejectedOrders ?? 0}</b></div>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>📊 Monthly Revenue (Last 12 Months)</h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '200px', paddingBottom: '2rem', position: 'relative' }}>
              {stats?.monthlySalesChart?.map((m, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
                  <span style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>{m.count > 0 ? `₹${(m.revenue/100000).toFixed(1)}L` : ''}</span>
                  <div style={{ width: '100%', maxWidth: '40px', background: m.revenue > 0 ? 'linear-gradient(to top, var(--accent-blue), var(--accent-neon))' : 'var(--border-light)', borderRadius: '4px 4px 0 0', height: `${Math.max((m.revenue / maxRev) * 100, 3)}%`, transition: 'height 0.5s ease', minHeight: '4px' }} title={`${m.month}: ₹${m.revenue.toLocaleString('en-IN')} (${m.count} cars)`} />
                  <span style={{ fontSize: '0.55rem', color: 'var(--text-secondary)', marginTop: '4px', transform: 'rotate(-45deg)', whiteSpace: 'nowrap' }}>{m.month.split(' ')[0]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CARS TAB */}
      {activeTab === 'cars' && (
        <>
          <button onClick={() => { setShowAddForm(!showAddForm); setImageFile(null); setImagePreview(null); }} style={{ background: showAddForm ? 'var(--danger)' : 'linear-gradient(135deg, var(--accent-blue), var(--accent-neon))', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontSize: '1rem' }}>
            <Plus size={18}/> {showAddForm ? 'Cancel' : 'Add New Car'}
          </button>

          {showAddForm && (
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Add New Car</h3>
              <form onSubmit={handleAddCar} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                {[['Brand *', 'brand', 'text', 'e.g. BMW'], ['Model *', 'model', 'text', 'e.g. X5'], ['Year *', 'modelYear', 'number', '2024'], ['Price (₹) *', 'price', 'number', '5500000'], ['Quantity *', 'quantity', 'number', '1']].map(([label, key, type, ph]) => (
                  <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{label}</label>
                    <input type={type} value={carForm[key]} onChange={e => setCarForm({...carForm, [key]: e.target.value})} required style={inp} placeholder={ph}/>
                  </div>
                ))}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Fuel Type</label>
                  <select value={carForm.fuelType} onChange={e => setCarForm({...carForm, fuelType: e.target.value})} style={{...inp, cursor: 'pointer'}}>
                    {['Petrol','Diesel','Electric','Hybrid'].map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Transmission</label>
                  <select value={carForm.transmission} onChange={e => setCarForm({...carForm, transmission: e.target.value})} style={{...inp, cursor: 'pointer'}}>
                    {['Automatic','Manual'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Description</label>
                  <textarea value={carForm.description} onChange={e => setCarForm({...carForm, description: e.target.value})} style={{...inp, minHeight: '70px', resize: 'vertical'}} placeholder="Describe this vehicle..."/>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>Car Image</label>
                  <div style={{ border: '2px dashed var(--border-glass)', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', cursor: 'pointer', background: imagePreview ? 'transparent' : 'var(--bg-secondary)' }} onClick={() => document.getElementById('car-img').click()}>
                    <input id="car-img" type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }}/>
                    {imagePreview ? <img src={imagePreview} alt="Preview" style={{ maxHeight: '180px', maxWidth: '100%', borderRadius: '8px', objectFit: 'cover' }}/> : <div><Upload size={28} color="var(--text-secondary)"/><p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Click to upload</p></div>}
                  </div>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <button type="submit" style={{ background: 'var(--accent-blue)', color: 'white', border: 'none', padding: '1rem 2rem', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', boxShadow: 'var(--shadow-glow)' }}>Add Car to Inventory</button>
                </div>
              </form>
            </div>
          )}

          {loading ? <p style={{ color: 'var(--accent-blue)' }}>Loading...</p> : (
            <div className="glass-panel" style={{ overflow: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                  {['ID','Image','Brand','Model','Year','Price','Qty','Stock','Actions'].map(h => <th key={h} style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.85rem' }}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {cars.length === 0 ? <tr><td colSpan="9" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No cars. Click "Add New Car".</td></tr> : cars.map(car => (
                    <tr key={car.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '0.75rem' }}>{car.id}</td>
                      <td style={{ padding: '0.5rem' }}>{car.imageUrl ? <img src={`http://localhost:8085${car.imageUrl}`} alt="" style={{ width: 55, height: 38, objectFit: 'cover', borderRadius: 4 }}/> : <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>—</span>}</td>
                      <td style={{ padding: '0.75rem', fontWeight: 500 }}>{car.brand}</td>
                      <td style={{ padding: '0.75rem' }}>{car.model}</td>
                      <td style={{ padding: '0.75rem' }}>{car.modelYear}</td>
                      <td style={{ padding: '0.75rem', color: 'var(--accent-blue)', fontWeight: 600 }}>₹{car.price?.toLocaleString('en-IN')}</td>
                      <td style={{ padding: '0.75rem', fontWeight: 'bold', color: car.quantity > 0 ? 'var(--success)' : 'var(--danger)' }}>{car.quantity ?? 0}</td>
                      <td style={{ padding: '0.75rem' }}><span style={{ background: car.quantity > 0 ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', color: car.quantity > 0 ? 'var(--success)' : 'var(--danger)', padding: '3px 8px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 'bold' }}>{car.quantity > 0 ? 'In Stock' : 'Out'}</span></td>
                      <td style={{ padding: '0.75rem' }}><div style={{ display: 'flex', gap: '0.4rem' }}><button onClick={() => openEditModal(car)} style={{ background: 'rgba(59,130,246,0.1)', color: 'var(--accent-blue)', border: '1px solid var(--accent-blue)', padding: '0.35rem 0.6rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}><Pencil size={13}/> Edit</button><button onClick={() => handleDeleteCar(car.id, `${car.brand} ${car.model}`)} style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger)', border: '1px solid var(--danger)', padding: '0.35rem 0.6rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}><Trash2 size={13}/> Delete</button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <div className="glass-panel" style={{ overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
              {['Order','Customer','Items','Total (₹)','Status','Date','Actions'].map(h => <th key={h} style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.85rem' }}>{h}</th>)}
            </tr></thead>
            <tbody>
              {orders.length === 0 ? <tr><td colSpan="7" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No orders yet.</td></tr> : orders.map(o => (
                <tr key={o.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '0.75rem' }}>#{o.id}</td>
                  <td style={{ padding: '0.75rem' }}><div style={{ fontWeight: 500 }}>{o.customerName || `User #${o.userId}`}</div>{o.customerEmail && <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{o.customerEmail}</div>}</td>
                  <td style={{ padding: '0.75rem' }}>{o.items?.map(it => <div key={it.id} style={{ fontSize: '0.8rem' }}>{it.carBrand} {it.carModel} — ₹{it.priceAtPurchase?.toLocaleString('en-IN')}</div>)}</td>
                  <td style={{ padding: '0.75rem', color: 'var(--accent-blue)', fontWeight: 600 }}>₹{o.totalAmount?.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '0.75rem' }}><Badge status={o.status}/></td>
                  <td style={{ padding: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{o.orderDate ? new Date(o.orderDate).toLocaleDateString() : '—'}</td>
                  <td style={{ padding: '0.75rem' }}>
                    {o.status === 'PENDING' ? (
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button onClick={() => handleStatus(o.id, 'APPROVED')} style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)', border: '1px solid var(--success)', padding: '0.35rem 0.6rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '3px' }}><CheckCircle size={13}/> Approve</button>
                        <button onClick={() => handleStatus(o.id, 'REJECTED')} style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger)', border: '1px solid var(--danger)', padding: '0.35rem 0.6rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '3px' }}><XCircle size={13}/> Reject</button>
                      </div>
                    ) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {/* EDIT MODAL */}
      {editCar && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }} onClick={() => setEditCar(null)}>
          <div className="glass-panel" style={{ padding: '2rem', width: '90%', maxWidth: '600px', maxHeight: '90vh', overflow: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3>Edit: {editCar.brand} {editCar.model}</h3>
              <button onClick={() => setEditCar(null)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={20}/></button>
            </div>
            <form onSubmit={handleSaveEdit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[['Brand', 'brand', 'text'], ['Model', 'model', 'text'], ['Year', 'modelYear', 'number'], ['Price (₹)', 'price', 'number'], ['Quantity', 'quantity', 'number']].map(([l, k, t]) => (
                <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{l}</label>
                  <input type={t} value={editForm[k]} onChange={e => setEditForm({...editForm, [k]: e.target.value})} required style={inp}/>
                </div>
              ))}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Fuel Type</label>
                <select value={editForm.fuelType} onChange={e => setEditForm({...editForm, fuelType: e.target.value})} style={{...inp, cursor: 'pointer'}}>
                  {['Petrol','Diesel','Electric','Hybrid'].map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Transmission</label>
                <select value={editForm.transmission} onChange={e => setEditForm({...editForm, transmission: e.target.value})} style={{...inp, cursor: 'pointer'}}>
                  {['Automatic','Manual'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Description</label>
                <textarea value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} style={{...inp, minHeight: '60px', resize: 'vertical'}}/>
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '0.75rem' }}>
                <button type="submit" style={{ background: 'var(--accent-blue)', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Save size={16}/> Save Changes</button>
                <button type="button" onClick={() => setEditCar(null)} style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-light)', padding: '0.75rem 1.5rem', borderRadius: '8px', cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
