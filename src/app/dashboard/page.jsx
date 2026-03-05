"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Package, ClipboardCheck, PlusCircle, Settings, Search, LogOut, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '@/lib/axios';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('products'); // 'products', 'add-product', 'profile'

  useEffect(() => {
    const storedUser = localStorage.getItem('oafn_user');
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const handleLogout = async () => {
    try {
      await api.post('/api/v1/auth/logout');
    } catch (e) {
      console.error(e);
    } finally {
      localStorage.removeItem('oafn_token');
      localStorage.removeItem('oafn_user');
      window.location.href = '/login'; // Force a full navigation to clear memory state
    }
  };

  if (!user) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-emerald-500" /></div>;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-emerald-950 text-emerald-100 flex flex-col shrink-0">
        <div className="p-6 border-b border-emerald-900/50">
          <h2 className="text-xl font-black text-white">OAFN Portal</h2>
          <p className="text-sm text-emerald-100 mt-2">
            Welcome, <span className="font-bold text-white">{user?.name ? user.name.split(' ')[0] : 'User'}</span>
          </p>
          <p className="text-xs text-emerald-400 uppercase tracking-wider mt-1">{user.role}</p>
        </div>

        <nav className="grow p-4 space-y-2">
          {user.role !== 'guest' && (
            <>
              <button
                onClick={() => setActiveTab('products')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === 'products' ? 'bg-emerald-900 text-white' : 'hover:bg-emerald-900/50'}`}
              >
                <Package className="w-5 h-5" /> My Products
              </button>
              <button
                onClick={() => setActiveTab('add-product')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === 'add-product' ? 'bg-emerald-900 text-white' : 'hover:bg-emerald-900/50'}`}
              >
                <PlusCircle className="w-5 h-5" /> Add New Product
              </button>
              {/* NEW: PGS Review Tab */}
              <button
                onClick={() => setActiveTab('pgs-review')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === 'pgs-review' ? 'bg-emerald-900 text-white' : 'hover:bg-emerald-900/50'}`}
              >
                <ClipboardCheck className="w-5 h-5" /> PGS Review
              </button>
            </>
          )}

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === 'profile' ? 'bg-emerald-900 text-white' : 'hover:bg-emerald-900/50'}`}
          >
            <Settings className="w-5 h-5" /> Public Profile
          </button>
        </nav>

        <div className="p-4 border-t border-emerald-900/50">
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors font-medium">
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="grow p-6 md:p-10 max-w-5xl">
        {activeTab === 'products' && <ProductsList user={user} setActiveTab={setActiveTab} />}
        {activeTab === 'add-product' && <AddProductForm setActiveTab={setActiveTab} />}
        {activeTab === 'profile' && <ProfileSettings />}
        {activeTab === 'pgs-review' && <PgsReviewForm />}
      </main>
    </div>
  );
}

// ==========================================
// SUB-COMPONENT: Products List
// ==========================================
function ProductsList({ user, setActiveTab }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/api/v1/products/me');
        if (res.data?.status === 'success') {
          setProducts(res.data.data);
        }
      } catch (err) {
        console.error('Failed to fetch products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <header className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-500 mt-1">Manage your certified organic products and QR codes.</p>
        </div>
        {products.length > 0 && (
          <button
            onClick={() => setActiveTab('add-product')}
            className="bg-emerald-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-emerald-500 transition-colors inline-flex items-center gap-2 shadow-sm"
          >
            <PlusCircle className="w-5 h-5" /> Add New Product
          </button>
        )}
      </header>

      {loading ? (
        <div className="py-20 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-emerald-500" /></div>
      ) : products.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 shadow-sm text-center">
          <Package className="w-16 h-16 text-emerald-100 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-700 mb-2">No products yet</h3>
          <p className="text-slate-500 mb-6 max-w-md mx-auto">
            Add your first product to generate a unique traceability QR code that buyers can scan.
          </p>
          <button
            onClick={() => setActiveTab('add-product')}
            className="bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-emerald-500 transition-colors inline-flex items-center gap-2 shadow-lg shadow-emerald-500/20"
          >
            <PlusCircle className="w-5 h-5" /> Add Product
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -z-0 opacity-50 group-hover:bg-emerald-100 transition-colors"></div>

              <div className="relative z-10 flex items-start justify-between mb-4">
                <div className="p-3 bg-emerald-100/50 text-emerald-600 rounded-xl">
                  <Package className="w-6 h-6" />
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${product.status === 'certified' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                  {product.status || 'Pending'}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-1 relative z-10 truncate">{product.name}</h3>
              <p className="text-slate-500 text-sm mb-4 relative z-10 flex items-center gap-1.5 font-medium">
                {product.category}
              </p>

              {product.qr_image_svg && (
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Traceability QR</p>
                  <div className="w-20 h-20 bg-slate-50 rounded-lg border border-slate-100 p-2" dangerouslySetInnerHTML={{ __html: product.qr_image_svg }}></div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ==========================================
// SUB-COMPONENT: Add Product Form
// ==========================================
function AddProductForm({ setActiveTab }) {
  const [formData, setFormData] = useState({ name: '', category: 'Crops', description: '' });
  const [status, setStatus] = useState({ loading: false, error: null, success: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: null, success: false });

    try {
      await api.post('/api/v1/products', formData);
      setStatus({ loading: false, error: null, success: true });
      setTimeout(() => setActiveTab('products'), 2000); // Redirect back to list
    } catch (err) {
      setStatus({ loading: false, error: 'Failed to create product. Please try again.', success: false });
    }
  };

  return (
    <div className="max-w-2xl">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Add New Product</h1>
        <p className="text-slate-500 mt-1">Details entered here will be visible when buyers scan your QR code.</p>
      </header>

      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        {status.success && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3 text-emerald-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-sm font-medium">Product added successfully! Your QR code is generating in the background.</p>
          </div>
        )}

        {status.error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-800">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <p className="text-sm font-medium">{status.error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Product Name</label>
            <input
              type="text" required placeholder="e.g. Premium Ofada Rice"
              value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
            <select
              value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 cursor-pointer"
            >
              <option value="Crops">Crops & Harvest</option>
              <option value="Inputs">Bio-Inputs & Fertilizers</option>
              <option value="Processed">Processed Goods</option>
              <option value="Livestock">Livestock & Poultry</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Traceability Description</label>
            <textarea
              rows="4" required placeholder="Describe your organic process, harvest date, and any special care taken..."
              value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none"
            />
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit" disabled={status.loading}
              className="bg-emerald-600 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-emerald-500 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {status.loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save & Generate QR"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// SUB-COMPONENT: Profile Settings
// ==========================================
function ProfileSettings() {
  const [formData, setFormData] = useState({ farm_name: '', state: '', bio: '', contact_email: '', contact_phone: '' });
  const [status, setStatus] = useState({ loading: true, saving: false, message: null, type: null });

  // Fetch current profile data on load
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/api/v1/directory/me/profile');
        setFormData({
          farm_name: res.data.data.farm_name || '',
          state: res.data.data.state || '',
          bio: res.data.data.bio || '',
          contact_email: res.data.data.contact_email || '',
          contact_phone: res.data.data.contact_phone || '',
        });
      } catch (err) {
        console.error("Could not fetch profile", err);
      } finally {
        setStatus(s => ({ ...s, loading: false }));
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: false, saving: true, message: null, type: null });

    try {
      await api.put('/api/v1/directory/me/profile', formData);
      setStatus({ loading: false, saving: false, message: 'Directory profile updated successfully!', type: 'success' });
    } catch (err) {
      setStatus({ loading: false, saving: false, message: 'Failed to update profile.', type: 'error' });
    }
  };

  if (status.loading) return <div className="py-20 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-emerald-500" /></div>;

  return (
    <div className="max-w-3xl">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Public Directory Profile</h1>
        <p className="text-slate-500 mt-1">This information is visible to the public. Contact details are only visible to verified buyers.</p>
      </header>

      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        {status.message && (
          <div className={`mb-6 p-4 border rounded-xl flex items-start gap-3 ${status.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
            {status.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" /> : <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />}
            <p className="text-sm font-medium">{status.message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Organization / Farm Name</label>
              <input
                type="text" required value={formData.farm_name} onChange={e => setFormData({ ...formData, farm_name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">State Location</label>
              <input
                type="text" required placeholder="e.g. Kano, Lagos, Oyo" value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Public Biography</label>
            <textarea
              rows="4" placeholder="Tell buyers about your agricultural journey and organic commitment..." value={formData.bio} onChange={e => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none"
            />
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Protected Contact Details</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Business Email</label>
                <input
                  type="email" value={formData.contact_email} onChange={e => setFormData({ ...formData, contact_email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Business Phone</label>
                <input
                  type="text" value={formData.contact_phone} onChange={e => setFormData({ ...formData, contact_phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit" disabled={status.saving}
              className="bg-slate-900 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {status.saving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// SUB-COMPONENT: PGS Assessment Form
// ==========================================

function PgsReviewForm() {
  const [farmers, setFarmers] = useState([]);
  const [loadingFarmers, setLoadingFarmers] = useState(true);

  const [formData, setFormData] = useState({
    directory_profile_id: '',
    product_id: '',
    score: '',
    status: 'approved',
    reviewer_comments: ''
  });

  const [status, setStatus] = useState({ loading: false, message: null, type: null });

  useEffect(() => {
    const fetchFarmers = async () => {
      try {
        const res = await api.get('/api/v1/certification/eligible-farmers');
        if (res.data?.status === 'success') {
          setFarmers(res.data.data);
        }
      } catch (err) {
        console.error('Failed to fetch eligible farmers', err);
      } finally {
        setLoadingFarmers(false);
      }
    };
    fetchFarmers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.directory_profile_id || !formData.product_id || formData.score === '') {
      setStatus({ loading: false, message: 'Please select a farmer, product, and provide a score.', type: 'error' });
      return;
    }

    setStatus({ loading: true, message: null, type: null });

    try {
      await api.post('/api/v1/certification/assessments', formData);

      setStatus({
        loading: false,
        message: 'Assessment submitted! The farmer’s directory status has been updated via the EDA pipeline.',
        type: 'success'
      });

      // Reset form after successful review
      setFormData({ directory_profile_id: '', product_id: '', score: '', status: 'approved', reviewer_comments: '' });

    } catch (err) {
      setStatus({
        loading: false,
        message: err.response?.data?.message || 'Failed to submit assessment. Check inputs and try again.',
        type: 'error'
      });
    }
  };

  const selectedFarmer = farmers.find(f => f.id.toString() === formData.directory_profile_id.toString());
  const selectedFarmerProducts = selectedFarmer ? selectedFarmer.products : [];

  return (
    <div className="max-w-2xl">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <ClipboardCheck className="w-8 h-8 text-emerald-600" />
          PGS Peer Review
        </h1>
        <p className="text-slate-500 mt-1">
          Evaluate an organic farm in your local cluster. Approving an assessment instantly grants them public certification.
        </p>
      </header>

      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        {status.message && (
          <div className={`mb-6 p-4 border rounded-xl flex items-start gap-3 ${status.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
            {status.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" /> : <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />}
            <p className="text-sm font-medium">{status.message}</p>
          </div>
        )}

        {loadingFarmers ? (
          <div className="py-12 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-emerald-500" /></div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Farmer to Review</label>
                <select
                  required
                  value={formData.directory_profile_id}
                  onChange={e => setFormData({ ...formData, directory_profile_id: e.target.value, product_id: '' })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                >
                  <option value="">Select a farmer...</option>
                  {farmers.map(farmer => (
                    <option key={farmer.id} value={farmer.id}>
                      {farmer.farm_name || `Farmer #${farmer.id}`}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Select Product</label>
                <select
                  required
                  disabled={!formData.directory_profile_id}
                  value={formData.product_id}
                  onChange={e => setFormData({ ...formData, product_id: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                >
                  <option value="">Select a product...</option>
                  {selectedFarmerProducts.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.name} ({product.category})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Assessment Score (0-100)</label>
              <input
                type="number" required min="0" max="100" placeholder="e.g. 85"
                value={formData.score} onChange={e => setFormData({ ...formData, score: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Inspection Outcome</label>
              <div className="grid grid-cols-2 gap-4">
                <label className={`border-2 rounded-xl p-4 cursor-pointer flex items-center gap-3 transition-colors ${formData.status === 'approved' ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  <input
                    type="radio" name="status" value="approved" className="hidden"
                    checked={formData.status === 'approved'} onChange={e => setFormData({ ...formData, status: e.target.value })}
                  />
                  <CheckCircle2 className={`w-6 h-6 ${formData.status === 'approved' ? 'text-emerald-500' : 'text-slate-300'}`} />
                  <span className="font-bold">Approve</span>
                </label>

                <label className={`border-2 rounded-xl p-4 cursor-pointer flex items-center gap-3 transition-colors ${formData.status === 'rejected' ? 'border-red-500 bg-red-50 text-red-900' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  <input
                    type="radio" name="status" value="rejected" className="hidden"
                    checked={formData.status === 'rejected'} onChange={e => setFormData({ ...formData, status: e.target.value })}
                  />
                  <AlertCircle className={`w-6 h-6 ${formData.status === 'rejected' ? 'text-red-500' : 'text-slate-300'}`} />
                  <span className="font-bold">Reject / Flag</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Reviewer Notes & Observations</label>
              <textarea
                rows="4" required placeholder="Detail the agroecological practices observed, compliance with standards, and any recommendations..."
                value={formData.reviewer_comments} onChange={e => setFormData({ ...formData, reviewer_comments: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit" disabled={status.loading}
                className="bg-slate-900 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {status.loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Submit Assessment"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}